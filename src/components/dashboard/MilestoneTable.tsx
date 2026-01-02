import { useMemo } from 'react';
import { Trophy, Lock, Clock, CheckCircle } from 'lucide-react';
import { useCheckIns } from '../../hooks/useCheckIns';
import { useHabits } from '../../hooks/useHabits';
import { formatDate, isHabitScheduledForDay } from '../../lib/utils';

const MILESTONES = [
    { days: 20, name: 'Momentum Starter', emoji: '🌱' },
    { days: 30, name: 'Habit Builder', emoji: '🔥' },
    { days: 50, name: 'Consistency Champion', emoji: '⚡' },
    { days: 60, name: 'Discipline Master', emoji: '💎' },
    { days: 75, name: 'Elite Performer', emoji: '🏆' },
    { days: 90, name: 'Iron Will', emoji: '🦾' },
    { days: 100, name: 'Centurion', emoji: '👑' },
];

export function MilestoneTable() {
    const { habits } = useHabits();
    const { checkIns } = useCheckIns({});

    // Calculate perfect days (all scheduled habits completed)
    const perfectDays = useMemo(() => {
        if (habits.length === 0) return 0;

        const dayMap = new Map<string, { scheduled: number; completed: number }>();

        // Count scheduled and completed for each day
        checkIns.forEach((checkIn) => {
            const existing = dayMap.get(checkIn.date) || { scheduled: 0, completed: 0 };
            existing.completed++;
            dayMap.set(checkIn.date, existing);
        });

        // Count scheduled habits per day
        const today = new Date();
        const startOfYear = new Date(today.getFullYear(), 0, 1);

        for (let date = new Date(startOfYear); date <= today; date.setDate(date.getDate() + 1)) {
            const dateStr = formatDate(date);
            const existing = dayMap.get(dateStr) || { scheduled: 0, completed: 0 };

            habits.forEach((habit) => {
                if (isHabitScheduledForDay(habit.frequency, habit.custom_days, date)) {
                    existing.scheduled++;
                }
            });

            if (existing.scheduled > 0) {
                dayMap.set(dateStr, existing);
            }
        }

        // Count perfect days
        let count = 0;
        dayMap.forEach(({ scheduled, completed }) => {
            if (scheduled > 0 && completed >= scheduled) {
                count++;
            }
        });

        return count;
    }, [habits, checkIns]);

    // Determine milestone statuses
    const milestoneStatuses = useMemo(() => {
        return MILESTONES.map((milestone) => {
            const isAchieved = perfectDays >= milestone.days;
            const isInProgress = !isAchieved && perfectDays > 0;
            const progress = isAchieved ? 100 : Math.round((perfectDays / milestone.days) * 100);

            return {
                ...milestone,
                isAchieved,
                isInProgress,
                isLocked: !isAchieved && !isInProgress,
                progress,
                current: perfectDays,
            };
        });
    }, [perfectDays]);

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase text-muted">Streak Milestones</span>
                <span className="text-sm font-medium">
                    <span className="text-accent">{perfectDays}</span>
                    <span className="text-muted"> perfect days</span>
                </span>
            </div>

            {milestoneStatuses.map((milestone) => (
                <div
                    key={milestone.days}
                    className={`milestone-row ${milestone.isAchieved ? 'is-achieved' : ''} ${milestone.isLocked ? 'is-locked' : ''}`}
                >
                    <div className="milestone-icon">
                        {milestone.isAchieved ? (
                            <CheckCircle size={16} />
                        ) : milestone.isInProgress ? (
                            <Clock size={16} />
                        ) : (
                            <Lock size={16} />
                        )}
                    </div>

                    <div className="milestone-content">
                        <div className="milestone-name">
                            <span>{milestone.emoji}</span> {milestone.name}
                        </div>
                        <div className="milestone-target">
                            {milestone.current}/{milestone.days} days
                        </div>
                    </div>

                    <div
                        className={`milestone-status ${milestone.isAchieved ? 'is-achieved' : ''} ${milestone.isInProgress ? 'is-progress' : ''}`}
                    >
                        {milestone.isAchieved ? 'Achieved' : milestone.isInProgress ? 'In Progress' : 'Locked'}
                    </div>
                </div>
            ))}
        </div>
    );
}
