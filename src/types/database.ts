export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    email: string;
                    full_name: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    email: string;
                    full_name?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    email?: string;
                    full_name?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            habits: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    description: string | null;
                    frequency: 'daily' | 'custom';
                    custom_days: number[] | null;
                    color: string;
                    icon: string;
                    is_archived: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    name: string;
                    description?: string | null;
                    frequency: 'daily' | 'custom';
                    custom_days?: number[] | null;
                    color?: string;
                    icon?: string;
                    is_archived?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    name?: string;
                    description?: string | null;
                    frequency?: 'daily' | 'custom';
                    custom_days?: number[] | null;
                    color?: string;
                    icon?: string;
                    is_archived?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            check_ins: {
                Row: {
                    id: string;
                    habit_id: string;
                    user_id: string;
                    date: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    habit_id: string;
                    user_id: string;
                    date: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    habit_id?: string;
                    user_id?: string;
                    date?: string;
                    created_at?: string;
                };
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Habit = Database['public']['Tables']['habits']['Row'];
export type CheckIn = Database['public']['Tables']['check_ins']['Row'];

export type HabitInsert = Database['public']['Tables']['habits']['Insert'];
export type HabitUpdate = Database['public']['Tables']['habits']['Update'];
export type CheckInInsert = Database['public']['Tables']['check_ins']['Insert'];
