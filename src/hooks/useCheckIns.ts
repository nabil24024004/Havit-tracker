import { useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import { formatDate, isHabitScheduledForDay, isFuture } from '../lib/utils';
import type { CheckIn, CheckInInsert, Habit } from '../types/database';

interface UseCheckInsOptions {
    habitId?: string;
    startDate?: Date;
    endDate?: Date;
}

export function useCheckIns(options: UseCheckInsOptions = {}) {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const { habitId, startDate, endDate } = options;

    // Build query key based on options
    const queryKey = useMemo(() => {
        const key: (string | undefined)[] = ['check-ins', user?.id];
        if (habitId) key.push(habitId);
        if (startDate) key.push(formatDate(startDate));
        if (endDate) key.push(formatDate(endDate));
        return key;
    }, [user?.id, habitId, startDate, endDate]);

    // Fetch check-ins
    const {
        data: checkIns = [],
        isLoading,
        error,
    } = useQuery({
        queryKey,
        queryFn: async (): Promise<CheckIn[]> => {
            if (!user) return [];

            let query = supabase
                .from('check_ins')
                .select('*')
                .eq('user_id', user.id)
                .order('date', { ascending: false });

            if (habitId) {
                query = query.eq('habit_id', habitId);
            }

            if (startDate) {
                query = query.gte('date', formatDate(startDate));
            }

            if (endDate) {
                query = query.lte('date', formatDate(endDate));
            }

            const { data, error } = await query;

            if (error) throw error;
            return (data || []) as CheckIn[];
        },
        enabled: !!user,
        staleTime: 1000 * 60 * 2, // 2 minutes
    });

    // Create a check-in
    const checkInMutation = useMutation({
        mutationFn: async (data: Omit<CheckInInsert, 'user_id'>): Promise<CheckIn> => {
            if (!user) throw new Error('No user logged in');

            const { data: checkIn, error } = await supabase
                .from('check_ins')
                .insert({
                    ...data,
                    user_id: user.id,
                })
                .select()
                .single();

            if (error) throw error;
            return checkIn as CheckIn;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['check-ins'] });
        },
    });

    // Remove a check-in (undo)
    const uncheckMutation = useMutation({
        mutationFn: async ({ habitId, date }: { habitId: string; date: string }): Promise<void> => {
            if (!user) throw new Error('No user logged in');

            const { error } = await supabase
                .from('check_ins')
                .delete()
                .eq('habit_id', habitId)
                .eq('date', date)
                .eq('user_id', user.id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['check-ins'] });
        },
    });

    // Toggle check-in for a habit on a specific date
    const toggleCheckIn = async (habitId: string, date: Date = new Date()): Promise<boolean> => {
        const dateStr = formatDate(date);
        const existingCheckIn = checkIns.find(
            (c) => c.habit_id === habitId && c.date === dateStr
        );

        if (existingCheckIn) {
            await uncheckMutation.mutateAsync({ habitId, date: dateStr });
            return false;
        } else {
            await checkInMutation.mutateAsync({ habit_id: habitId, date: dateStr });
            return true;
        }
    };

    // Check if a habit is checked in for a specific date
    const isCheckedIn = (habitId: string, date: Date = new Date()): boolean => {
        const dateStr = formatDate(date);
        return checkIns.some((c) => c.habit_id === habitId && c.date === dateStr);
    };

    // Get check-in status for a habit on a specific date
    const getCheckInStatus = (
        habit: Habit,
        date: Date
    ): 'completed' | 'missed' | 'future' | 'not-scheduled' => {
        const isScheduled = isHabitScheduledForDay(
            habit.frequency,
            habit.custom_days,
            date
        );

        if (!isScheduled) {
            return 'not-scheduled';
        }

        if (isFuture(date)) {
            return 'future';
        }

        const checked = isCheckedIn(habit.id, date);
        return checked ? 'completed' : 'missed';
    };

    return {
        checkIns,
        isLoading,
        error,
        checkIn: checkInMutation.mutateAsync,
        uncheck: uncheckMutation.mutateAsync,
        toggleCheckIn,
        isCheckedIn,
        getCheckInStatus,
        isToggling: checkInMutation.isPending || uncheckMutation.isPending,
    };
}

// Hook for fetching check-ins for today
export function useTodayCheckIns() {
    const today = new Date();
    return useCheckIns({
        startDate: today,
        endDate: today,
    });
}

// Hook for fetching check-ins for a specific month
export function useMonthCheckIns(year: number, month: number) {
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0);

    return useCheckIns({
        startDate,
        endDate,
    });
}
