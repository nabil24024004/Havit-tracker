import { useMemo } from 'react';
import { TrendingUp, Target, Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import { ProgressRing } from '../components/progress/ProgressRing';
import { InsightCard } from '../components/progress/InsightCard';
import { useHabits } from '../hooks/useHabits';
import { useMonthCheckIns } from '../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, getDaysInMonth, isPast, isToday, getMonthName } from '../lib/utils';
import './Statistics.css';

export function Statistics() {
    const today = new Date();
    const { habits } = useHabits();
    const { checkIns } = useMonthCheckIns(today.getFullYear(), today.getMonth());

    // Calculate overall monthly stats
    const monthlyStats = useMemo<{
        completionRate: number;
        totalCompleted: number;
        totalScheduled: number;
        currentStreak: number;
        bestHabit: { name: string; percentage: number } | null;
    }>(() => {
        if (habits.length === 0) {
            return {
                completionRate: 0,
                totalCompleted: 0,
                totalScheduled: 0,
                currentStreak: 0,
                bestHabit: null,
            };
        }

        const daysInMonth = getDaysInMonth(today.getFullYear(), today.getMonth());
        let totalScheduled = 0;
        let totalCompleted = 0;

        // Track per-habit stats
        const habitStats = new Map<string, { scheduled: number; completed: number }>();

        habits.forEach((habit) => {
            let habitScheduled = 0;
            let habitCompleted = 0;

            daysInMonth.forEach((date) => {
                if (!isPast(date) && !isToday(date)) return;

                const isScheduled = isHabitScheduledForDay(habit.frequency, habit.custom_days, date);
                if (!isScheduled) return;

                habitScheduled++;
                totalScheduled++;

                const dateStr = formatDate(date);
                const isComplete = checkIns.some(
                    (c) => c.habit_id === habit.id && c.date === dateStr
                );

                if (isComplete) {
                    habitCompleted++;
                    totalCompleted++;
                }
            });

            habitStats.set(habit.id, { scheduled: habitScheduled, completed: habitCompleted });
        });

        // Find best performing habit
        let bestHabit: { name: string; percentage: number } | null = null;
        habitStats.forEach((stats, habitId) => {
            if (stats.scheduled === 0) return;
            const percentage = (stats.completed / stats.scheduled) * 100;
            const habit = habits.find((h) => h.id === habitId);
            if (habit && (!bestHabit || percentage > bestHabit.percentage)) {
                bestHabit = { name: habit.name, percentage: Math.round(percentage) };
            }
        });

        // Calculate current streak (simplified: consecutive days with all habits completed)
        let currentStreak = 0;
        const sortedDays = [...daysInMonth]
            .filter((d) => isPast(d) || isToday(d))
            .reverse();

        for (const date of sortedDays) {
            let allCompleted = true;
            let anyScheduled = false;

            for (const habit of habits) {
                const isScheduled = isHabitScheduledForDay(habit.frequency, habit.custom_days, date);
                if (!isScheduled) continue;

                anyScheduled = true;
                const dateStr = formatDate(date);
                const isComplete = checkIns.some(
                    (c) => c.habit_id === habit.id && c.date === dateStr
                );
                if (!isComplete) {
                    allCompleted = false;
                    break;
                }
            }

            if (anyScheduled && allCompleted) {
                currentStreak++;
            } else if (anyScheduled) {
                break;
            }
        }

        return {
            completionRate: totalScheduled > 0 ? Math.round((totalCompleted / totalScheduled) * 100) : 0,
            totalCompleted,
            totalScheduled,
            currentStreak,
            bestHabit,
        };
    }, [habits, checkIns]);

    const getEncouragingMessage = () => {
        const rate = monthlyStats.completionRate;
        if (rate >= 90) return "Incredible! You're building unstoppable momentum.";
        if (rate >= 75) return "Amazing consistency! Keep nurturing these habits.";
        if (rate >= 50) return "You're making real progress. Every day counts.";
        if (rate >= 25) return "You're showing up. That's what matters most.";
        return "Every journey has a beginning. You're on your way.";
    };

    return (
        <div className="statistics page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">Statistics</h1>
                    <p className="text-muted">{getMonthName(today.getMonth())} {today.getFullYear()}</p>
                </header>

                {habits.length === 0 ? (
                    <div className="empty-state">
                        <Sparkles />
                        <h3>No habits yet</h3>
                        <p>Create habits to see your statistics here.</p>
                    </div>
                ) : (
                    <>
                        {/* Main Progress Ring */}
                        <section className="section stats-main">
                            <div className="stats-ring-card">
                                <ProgressRing
                                    percentage={monthlyStats.completionRate}
                                    size={160}
                                    strokeWidth={12}
                                    label="Monthly completion"
                                />
                            </div>
                            <p className="stats-message">{getEncouragingMessage()}</p>
                        </section>

                        {/* Insight Cards */}
                        <section className="section stats-insights">
                            <InsightCard
                                icon={<Target />}
                                title="Check-ins"
                                value={`${monthlyStats.totalCompleted}/${monthlyStats.totalScheduled}`}
                                subtitle="This month"
                            />

                            <InsightCard
                                icon={<CalendarIcon />}
                                title="Current streak"
                                value={`${monthlyStats.currentStreak} day${monthlyStats.currentStreak !== 1 ? 's' : ''}`}
                                subtitle="Keep it going!"
                            />

                            {monthlyStats.bestHabit && (
                                <InsightCard
                                    icon={<TrendingUp />}
                                    title="Best habit"
                                    value={monthlyStats.bestHabit.name}
                                    subtitle={`${monthlyStats.bestHabit.percentage}% completion`}
                                />
                            )}
                        </section>

                        {/* Gentle reminder */}
                        <section className="stats-reminder">
                            <p>
                                Remember: these numbers are just a reflection, not a judgment.
                                Every effort you make is valuable.
                            </p>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}
