import { useCallback, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { Habit, HabitInsert, HabitUpdate } from '../types/database';

export function useHabits() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    // Fetch all active (non-archived) habits
    const {
        data: habits = [],
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['habits', user?.id],
        queryFn: async (): Promise<Habit[]> => {
            if (!user) return [];

            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .eq('user_id', user.id)
                .eq('is_archived', false)
                .order('created_at', { ascending: true });

            if (error) throw error;
            return (data || []) as Habit[];
        },
        enabled: !!user,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    // Fetch all habits including archived
    const {
        data: allHabits = [],
        isLoading: isLoadingAll,
    } = useQuery({
        queryKey: ['habits', 'all', user?.id],
        queryFn: async (): Promise<Habit[]> => {
            if (!user) return [];

            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: true });

            if (error) throw error;
            return (data || []) as Habit[];
        },
        enabled: !!user,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    // Create a new habit
    const createHabitMutation = useMutation({
        mutationFn: async (habit: Omit<HabitInsert, 'user_id'>): Promise<Habit> => {
            if (!user) throw new Error('No user logged in');

            const { data, error } = await supabase
                .from('habits')
                .insert({
                    ...habit,
                    user_id: user.id,
                })
                .select()
                .single();

            if (error) throw error;
            return data as Habit;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['habits'] });
        },
    });

    // Update a habit
    const updateHabitMutation = useMutation({
        mutationFn: async ({ id, ...updates }: HabitUpdate & { id: string }): Promise<Habit> => {
            const { data, error } = await supabase
                .from('habits')
                .update({
                    ...updates,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            return data as Habit;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['habits'] });
        },
    });

    // Archive a habit (soft delete)
    const archiveHabitMutation = useMutation({
        mutationFn: async (habitId: string): Promise<void> => {
            const { error } = await supabase
                .from('habits')
                .update({
                    is_archived: true,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', habitId);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['habits'] });
        },
    });

    // Unarchive a habit
    const unarchiveHabitMutation = useMutation({
        mutationFn: async (habitId: string): Promise<void> => {
            const { error } = await supabase
                .from('habits')
                .update({
                    is_archived: false,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', habitId);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['habits'] });
        },
    });

    // Delete a habit permanently
    const deleteHabitMutation = useMutation({
        mutationFn: async (habitId: string): Promise<void> => {
            console.log('Deleting habit:', habitId);

            // First delete all check-ins for this habit
            const { error: checkInsError } = await supabase
                .from('check_ins')
                .delete()
                .eq('habit_id', habitId);

            if (checkInsError) {
                console.error('Error deleting check-ins:', checkInsError);
                // Continue anyway - might not have any check-ins
            }

            // Then delete the habit itself
            const { error } = await supabase
                .from('habits')
                .delete()
                .eq('id', habitId);

            if (error) {
                console.error('Error deleting habit:', error);
                throw error;
            }

            console.log('Habit deleted successfully');
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['habits'] });
            queryClient.invalidateQueries({ queryKey: ['checkIns'] });
        },
        onError: (error) => {
            console.error('Delete mutation error:', error);
            alert('Failed to delete habit. Check console for details.');
        },
    });

    // Get a single habit by ID
    const getHabitById = useCallback(
        (habitId: string): Habit | undefined => {
            return allHabits.find((h) => h.id === habitId);
        },
        [allHabits]
    );

    // Archived habits
    const archivedHabits = useMemo(
        () => allHabits.filter((h) => h.is_archived),
        [allHabits]
    );

    return {
        habits,
        allHabits,
        archivedHabits,
        isLoading,
        isLoadingAll,
        error,
        refetch,
        createHabit: createHabitMutation.mutateAsync,
        updateHabit: updateHabitMutation.mutateAsync,
        archiveHabit: archiveHabitMutation.mutateAsync,
        unarchiveHabit: unarchiveHabitMutation.mutateAsync,
        deleteHabit: deleteHabitMutation.mutateAsync,
        isCreating: createHabitMutation.isPending,
        isUpdating: updateHabitMutation.isPending,
        isArchiving: archiveHabitMutation.isPending,
        isDeleting: deleteHabitMutation.isPending,
        getHabitById,
    };
}
