import { useState, useMemo, useCallback } from 'react';
import { MonthSelector } from '../components/calendar/MonthSelector';
import { MonthlyCalendar } from '../components/calendar/MonthlyCalendar';
import { useHabits } from '../hooks/useHabits';
import { useMonthCheckIns } from '../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, isFuture } from '../lib/utils';
import './Calendar.css';

type DayStatus = 'completed' | 'missed' | 'future' | 'not-scheduled' | 'empty';

export function Calendar() {
    const today = new Date();
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

    const { habits } = useHabits();
    const { checkIns } = useMonthCheckIns(currentYear, currentMonth);

    // Check if can navigate to next month (not beyond current month)
    const canGoNext = useMemo(() => {
        if (currentYear < today.getFullYear()) return true;
        if (currentYear === today.getFullYear() && currentMonth < today.getMonth()) return true;
        return false;
    }, [currentYear, currentMonth]);

    const handlePrevious = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear((y) => y - 1);
        } else {
            setCurrentMonth((m) => m - 1);
        }
    };

    const handleNext = () => {
        if (!canGoNext) return;
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear((y) => y + 1);
        } else {
            setCurrentMonth((m) => m + 1);
        }
    };

    // Get day status based on all habits or a specific habit
    const getDayStatus = useCallback(
        (date: Date): DayStatus => {
            const habitsToCheck = selectedHabitId
                ? habits.filter((h) => h.id === selectedHabitId)
                : habits;

            if (habitsToCheck.length === 0) return 'not-scheduled';

            const dateStr = formatDate(date);

            // Count scheduled and completed habits for this day
            let scheduledCount = 0;
            let completedCount = 0;

            habitsToCheck.forEach((habit) => {
                const isScheduled = isHabitScheduledForDay(
                    habit.frequency,
                    habit.custom_days,
                    date
                );

                if (isScheduled) {
                    scheduledCount++;
                    const isComplete = checkIns.some(
                        (c) => c.habit_id === habit.id && c.date === dateStr
                    );
                    if (isComplete) completedCount++;
                }
            });

            if (scheduledCount === 0) return 'not-scheduled';
            if (isFuture(date)) return 'future';
            if (completedCount === scheduledCount) return 'completed';
            if (completedCount > 0) return 'completed'; // Partial completion still shows as completed
            return 'missed';
        },
        [habits, checkIns, selectedHabitId]
    );

    return (
        <div className="calendar-page page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">Calendar</h1>
                </header>

                {/* Habit Filter */}
                {habits.length > 0 && (
                    <div className="calendar-filter">
                        <button
                            type="button"
                            className={`filter-chip ${selectedHabitId === null ? 'active' : ''}`}
                            onClick={() => setSelectedHabitId(null)}
                        >
                            All habits
                        </button>
                        {habits.map((habit) => (
                            <button
                                key={habit.id}
                                type="button"
                                className={`filter-chip ${selectedHabitId === habit.id ? 'active' : ''}`}
                                onClick={() => setSelectedHabitId(habit.id)}
                                style={{ '--chip-color': habit.color } as React.CSSProperties}
                            >
                                {habit.name}
                            </button>
                        ))}
                    </div>
                )}

                <section className="section">
                    <MonthSelector
                        year={currentYear}
                        month={currentMonth}
                        onPrevious={handlePrevious}
                        onNext={handleNext}
                        canGoNext={canGoNext}
                    />

                    <MonthlyCalendar
                        year={currentYear}
                        month={currentMonth}
                        getDayStatus={getDayStatus}
                    />
                </section>

                {habits.length === 0 && (
                    <div className="empty-state">
                        <p>Create habits to see your progress here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
