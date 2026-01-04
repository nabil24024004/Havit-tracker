import { useMemo, useCallback } from 'react';
import { Check } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';
import { useCheckIns } from '../../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, getDaysInMonth, isPast } from '../../lib/utils';

export function MonthTable() {
    const { habits } = useHabits();
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    // Get all days in current month
    const monthDays = useMemo(() => getDaysInMonth(currentYear, currentMonth), [currentYear, currentMonth]);

    // Get check-ins for the month
    const { checkIns, toggleCheckIn, isToggling } = useCheckIns({
        startDate: monthDays[0],
        endDate: monthDays[monthDays.length - 1],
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

    // Calculate monthly average
    const monthlyAverage = useMemo(() => {
        let totalProgress = 0;
        let daysWithData = 0;

        monthDays.forEach((date) => {
            if (date <= today) {
                const progress = getDayProgress(date);
                if (progress >= 0) {
                    totalProgress += progress;
                    daysWithData++;
                }
            }
        });

        if (daysWithData === 0) return 0;
        return Math.round(totalProgress / daysWithData);
    }, [monthDays, getDayProgress]);

    // Handle toggle
    const handleToggle = async (habitId: string, date: Date) => {
        if (isToggling) return;
        await toggleCheckIn(habitId, date);
    };

    const monthName = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    if (habits.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📅</div>
                <p>Add habits to see monthly log</p>
            </div>
        );
    }

    return (
        <div className="scroll-container" style={{ maxHeight: '400px' }}>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>{monthName}</th>
                        {habits.map((habit) => (
                            <th key={habit.id} className="cell-checkbox" title={habit.name}>
                                {habit.icon || habit.name.charAt(0).toUpperCase()}
                            </th>
                        ))}
                        <th className="cell-progress">%</th>
                    </tr>
                </thead>
                <tbody>
                    {monthDays.map((date) => {
                        const dateStr = formatDate(date);
                        const isToday = dateStr === formatDate(today);
                        const dayProgress = getDayProgress(date);
                        const isFuture = date > today;
                        const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });

                        return (
                            <tr key={dateStr} className={isToday ? 'is-today' : ''}>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{date.getDate()}</span>
                                        <span className="text-muted text-xs">{dayOfWeek}</span>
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
                                                aria-label={`${checked ? 'Uncheck' : 'Check'} ${habit.name} for day ${date.getDate()}`}
                                                title={isPastDay ? 'Past days cannot be edited' : undefined}
                                            >
                                                {checked && <Check size={14} />}
                                            </button>
                                        </td>
                                    );
                                })}
                                <td className="cell-progress">
                                    {!isFuture ? (
                                        <div className="progress-inline">
                                            <div className="progress-bar">
                                                <div
                                                    className={`progress-bar-fill ${dayProgress < 100 && dayProgress > 0 ? 'is-partial' : ''}`}
                                                    style={{ width: `${dayProgress}%` }}
                                                />
                                            </div>
                                            <span className="progress-label">{dayProgress}%</span>
                                        </div>
                                    ) : (
                                        <span className="text-muted text-xs">—</span>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
                <tfoot>
                    <tr style={{ background: 'var(--bg-elevated)' }}>
                        <td colSpan={habits.length + 1}>
                            <span className="font-medium">Monthly Average</span>
                        </td>
                        <td className="cell-progress">
                            <span className="font-bold text-accent">{monthlyAverage}%</span>
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}
