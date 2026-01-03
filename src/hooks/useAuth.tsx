import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    type ReactNode,
} from 'react';
import { supabase } from '../lib/supabase';
import type { User, Session, AuthError } from '@supabase/supabase-js';
import type { Profile } from '../types/database';

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    session: Session | null;
    isLoading: boolean;
    signUp: (email: string, password: string, fullName?: string) => Promise<{ error: AuthError | null }>;
    signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
    signOut: () => Promise<void>;
    updateProfile: (updates: Partial<Profile>) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch user profile from database
    const fetchProfile = useCallback(async (userId: string): Promise<Profile | null> => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (error) {
            console.error('Error fetching profile:', error);
            return null;
        }

        return data as Profile;
    }, []);

    // Create profile if it doesn't exist
    const createProfile = useCallback(async (user: User, fullName?: string): Promise<Profile | null> => {
        const { data, error } = await supabase
            .from('profiles')
            .insert({
                id: user.id,
                email: user.email!,
                full_name: fullName || null,
            })
            .select()
            .single();

        if (error) {
            // Profile might already exist (race condition), try fetching it
            if (error.code === '23505') {
                return await fetchProfile(user.id);
            }
            console.error('Error creating profile:', error);
            return null;
        }

        return data as Profile;
    }, [fetchProfile]);

    // Handle auth state changes
    useEffect(() => {
        let isMounted = true;

        // Get initial session with error handling and refresh
        const initSession = async () => {
            try {
                // First, try to get existing session
                const { data: { session }, error } = await supabase.auth.getSession();

                if (error) {
                    console.error('Error getting session:', error);
                    if (isMounted) setIsLoading(false);
                    return;
                }

                // If we have a session, try refreshing it to ensure it's valid
                if (session) {
                    const { data: refreshed, error: refreshError } = await supabase.auth.refreshSession();

                    if (refreshError) {
                        // Session is invalid/expired, clear it
                        console.warn('Session refresh failed, clearing auth state');
                        await supabase.auth.signOut();
                        if (isMounted) {
                            setSession(null);
                            setUser(null);
                            setProfile(null);
                            setIsLoading(false);
                        }
                        return;
                    }

                    // Use refreshed session
                    if (isMounted && refreshed.session) {
                        setSession(refreshed.session);
                        setUser(refreshed.session.user);

                        try {
                            const profileData = await fetchProfile(refreshed.session.user.id);
                            if (isMounted) setProfile(profileData);
                        } catch (profileError) {
                            console.error('Error fetching profile:', profileError);
                        }
                    }
                } else {
                    // No session
                    if (isMounted) {
                        setSession(null);
                        setUser(null);
                    }
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        // Add a timeout fallback to prevent infinite loading
        const timeout = setTimeout(() => {
            if (isMounted) {
                console.warn('Auth initialization timeout, forcing loading complete');
                setIsLoading(false);
            }
        }, 5000);

        initSession();

        return () => {
            isMounted = false;
            clearTimeout(timeout);
        };

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                setSession(session);
                setUser(session?.user ?? null);

                if (session?.user) {
                    if (event === 'SIGNED_IN') {
                        // Try to fetch existing profile or create new one
                        let profileData = await fetchProfile(session.user.id);
                        if (!profileData) {
                            profileData = await createProfile(session.user);
                        }
                        setProfile(profileData);
                    } else {
                        const profileData = await fetchProfile(session.user.id);
                        setProfile(profileData);
                    }
                } else {
                    setProfile(null);
                }

                setIsLoading(false);
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [fetchProfile, createProfile]);

    // Sign up with email and password
    const signUp = async (email: string, password: string, fullName?: string) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });

        if (!error && data.user) {
            await createProfile(data.user, fullName);
        }

        return { error };
    };

    // Sign in with email and password
    const signIn = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        return { error };
    };

    // Sign out
    const signOut = async () => {
        try {
            await supabase.auth.signOut();
        } catch (error) {
            console.error('Error signing out:', error);
        } finally {
            setUser(null);
            setProfile(null);
            setSession(null);
        }
    };

    // Update profile
    const updateProfile = async (updates: Partial<Profile>) => {
        if (!user) {
            return { error: new Error('No user logged in') };
        }

        const { error } = await supabase
            .from('profiles')
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq('id', user.id);

        if (!error) {
            setProfile((prev) => prev ? { ...prev, ...updates } : null);
        }

        return { error: error ? new Error(error.message) : null };
    };

    const value = {
        user,
        profile,
        session,
        isLoading,
        signUp,
        signIn,
        signOut,
        updateProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
