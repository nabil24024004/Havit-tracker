import { useMemo, useCallback } from 'react';
import { Check } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';
import { useCheckIns } from '../../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, isPast } from '../../lib/utils';

export function WeekTable() {
    const { habits } = useHabits();
    const today = new Date();

    // Get the start of the current week (Monday)
    const weekDays = useMemo(() => {
        const days: Date[] = [];
        const currentDay = today.getDay();
        const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;

        for (let i = 0; i < 7; i++) {
            const day = new Date(today);
            day.setDate(today.getDate() + mondayOffset + i);
            days.push(day);
        }
        return days;
    }, []);

    // Get check-ins for the week
    const startDate = weekDays[0];
    const endDate = weekDays[6];
    const { checkIns, toggleCheckIn, isToggling } = useCheckIns({
        startDate,
        endDate,
    });

    // Check if a habit is checked for a specific date
    const isChecked = useCallback(
        (habitId: string, date: Date): boolean => {
            const dateStr = formatDate(date);
            return checkIns.some((c) => c.habit_id === habitId && c.date === dateStr);
        },
        [checkIns]
    );

    // Calculate daily progress
    const getDayProgress = useCallback(
        (date: Date): number => {
            if (habits.length === 0) return 0;

            let scheduled = 0;
            let completed = 0;

            habits.forEach((habit) => {
                if (isHabitScheduledForDay(habit.frequency, habit.custom_days, date)) {
                    scheduled++;
                    if (isChecked(habit.id, date)) {
                        completed++;
                    }
                }
            });

            if (scheduled === 0) return 0;
            return Math.round((completed / scheduled) * 100);
        },
        [habits, isChecked]
    );

    // Handle toggle
    const handleToggle = async (habitId: string, date: Date) => {
        if (isToggling) return;
        await toggleCheckIn(habitId, date);
    };

    // Day names
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    if (habits.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <p>Add habits to start tracking</p>
            </div>
        );
    }

    return (
        <div className="scroll-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Day</th>
                        {habits.map((habit) => (
                            <th key={habit.id} className="cell-checkbox" title={habit.name}>
                                {habit.icon || habit.name.charAt(0).toUpperCase()}
                            </th>
                        ))}
                        <th className="cell-progress">Progress</th>
                    </tr>
                </thead>
                <tbody>
                    {weekDays.map((date, dayIndex) => {
                        const isToday = formatDate(date) === formatDate(today);
                        const dayProgress = getDayProgress(date);
                        const isFuture = date > today;

                        return (
                            <tr key={date.toISOString()} className={isToday ? 'is-today' : ''}>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{dayNames[dayIndex]}</span>
                                        <span className="text-muted text-xs">{date.getDate()}</span>
                                    </div>
                                </td>
                                {habits.map((habit) => {
                                    const isScheduled = isHabitScheduledForDay(habit.frequency, habit.custom_days, date);
                                    const checked = isChecked(habit.id, date);
                                    const isPastDay = isPast(date);

                                    if (!isScheduled) {
                                        return (
                                            <td key={habit.id} className="cell-checkbox">
                                                <span className="text-muted">—</span>
                                            </td>
                                        );
                                    }

                                    return (
                                        <td key={habit.id} className="cell-checkbox">
                                            <button
                                                type="button"
                                                className={`check-cell ${checked ? 'is-checked' : ''} ${isPastDay ? 'is-locked' : ''}`}
                                                onClick={() => handleToggle(habit.id, date)}
                                                disabled={isFuture || isPastDay || isToggling}
                                                aria-label={`${checked ? 'Uncheck' : 'Check'} ${habit.name} for ${dayNames[dayIndex]}`}
                                                title={isPastDay ? 'Past days cannot be edited' : undefined}
                                            >
                                                {checked && <Check size={14} />}
                                            </button>
                                        </td>
                                    );
                                })}
                                <td className="cell-progress">
                                    <div className="progress-inline">
                                        <div className="progress-bar">
                                            <div
                                                className={`progress-bar-fill ${dayProgress < 100 && dayProgress > 0 ? 'is-partial' : ''}`}
                                                style={{ width: `${dayProgress}%` }}
                                            />
                                        </div>
                                        <span className="progress-label">{dayProgress}%</span>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
