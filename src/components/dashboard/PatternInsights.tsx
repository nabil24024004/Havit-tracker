import { useMemo } from 'react';
import { TrendingUp, BarChart3, AlertCircle } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';
import { useCheckIns } from '../../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, getDaysInMonth } from '../../lib/utils';

export function PatternInsights() {
    const { habits } = useHabits();
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    // Get check-ins for current month
    const monthDays = getDaysInMonth(currentYear, currentMonth);
    const { checkIns } = useCheckIns({
        startDate: monthDays[0],
        endDate: monthDays[monthDays.length - 1],
    });

    // Analyze patterns
    const insights = useMemo(() => {
        if (habits.length === 0 || checkIns.length === 0) {
            return [];
        }

        const result: { icon: typeof TrendingUp; text: string }[] = [];

        // Weekly pattern analysis (by day of week)
        const dayOfWeekStats = [0, 0, 0, 0, 0, 0, 0].map(() => ({
            scheduled: 0,
            completed: 0,
        }));

        monthDays.forEach((date) => {
            if (date > today) return;
            const dow = date.getDay();
            const dateStr = formatDate(date);

            habits.forEach((habit) => {
                if (isHabitScheduledForDay(habit.frequency, habit.custom_days, date)) {
                    dayOfWeekStats[dow].scheduled++;
                    const isComplete = checkIns.some(
                        (c) => c.habit_id === habit.id && c.date === dateStr
                    );
                    if (isComplete) dayOfWeekStats[dow].completed++;
                }
            });
        });

        // Find best and worst days
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        let bestDay = { dow: -1, rate: 0 };
        let worstDay = { dow: -1, rate: 100 };

        dayOfWeekStats.forEach((stats, dow) => {
            if (stats.scheduled > 0) {
                const rate = Math.round((stats.completed / stats.scheduled) * 100);
                if (rate > bestDay.rate) {
                    bestDay = { dow, rate };
                }
                if (rate < worstDay.rate) {
                    worstDay = { dow, rate };
                }
            }
        });

        if (bestDay.dow >= 0 && bestDay.rate > 0) {
            result.push({
                icon: TrendingUp,
                text: `${dayNames[bestDay.dow]}s are your strongest day (${bestDay.rate}% completion)`,
            });
        }

        // Weekend vs weekday comparison
        const weekdayStats = { scheduled: 0, completed: 0 };
        const weekendStats = { scheduled: 0, completed: 0 };

        dayOfWeekStats.forEach((stats, dow) => {
            if (dow === 0 || dow === 6) {
                weekendStats.scheduled += stats.scheduled;
                weekendStats.completed += stats.completed;
            } else {
                weekdayStats.scheduled += stats.scheduled;
                weekdayStats.completed += stats.completed;
            }
        });

        const weekdayRate = weekdayStats.scheduled > 0
            ? Math.round((weekdayStats.completed / weekdayStats.scheduled) * 100)
            : 0;
        const weekendRate = weekendStats.scheduled > 0
            ? Math.round((weekendStats.completed / weekendStats.scheduled) * 100)
            : 0;

        if (weekdayStats.scheduled > 0 && weekendStats.scheduled > 0) {
            const diff = weekdayRate - weekendRate;
            if (diff > 10) {
                result.push({
                    icon: BarChart3,
                    text: `Weekend completion drops by ${diff}% compared to weekdays`,
                });
            } else if (diff < -10) {
                result.push({
                    icon: BarChart3,
                    text: `Weekends outperform weekdays by ${Math.abs(diff)}%`,
                });
            }
        }

        // Find consistently skipped habit
        const habitStats = habits.map((habit) => {
            let scheduled = 0;
            let completed = 0;

            monthDays.forEach((date) => {
                if (date > today) return;
                if (isHabitScheduledForDay(habit.frequency, habit.custom_days, date)) {
                    scheduled++;
                    const dateStr = formatDate(date);
                    const isComplete = checkIns.some(
                        (c) => c.habit_id === habit.id && c.date === dateStr
                    );
                    if (isComplete) completed++;
                }
            });

            const rate = scheduled > 0 ? Math.round((completed / scheduled) * 100) : 0;
            return { habit, rate, scheduled };
        }).filter((s) => s.scheduled >= 5); // Only habits with enough data

        const lowestHabit = habitStats.sort((a, b) => a.rate - b.rate)[0];
        if (lowestHabit && lowestHabit.rate < 50) {
            result.push({
                icon: AlertCircle,
                text: `"${lowestHabit.habit.name}" has the lowest completion (${lowestHabit.rate}%)`,
            });
        }

        return result.slice(0, 3); // Max 3 insights
    }, [habits, checkIns, monthDays]);

    if (insights.length === 0) {
        return (
            <div className="empty-state" style={{ padding: 'var(--space-4)' }}>
                <p className="text-muted text-sm">Not enough data for insights yet</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <span className="text-xs uppercase text-muted">Pattern Insights</span>
            {insights.map((insight, index) => (
                <div key={index} className="insight-card">
                    <insight.icon size={16} className="insight-icon" />
                    <p className="insight-text">{insight.text}</p>
                </div>
            ))}
        </div>
    );
}
