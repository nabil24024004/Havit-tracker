import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Archive, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { HabitForm } from '../components/habits/HabitForm';
import { MonthSelector } from '../components/calendar/MonthSelector';
import { MonthlyCalendar } from '../components/calendar/MonthlyCalendar';
import { ProgressRing } from '../components/progress/ProgressRing';
import { useHabits } from '../hooks/useHabits';
import { useMonthCheckIns } from '../hooks/useCheckIns';
import { formatDate, isHabitScheduledForDay, getDaysInMonth, isPast, isToday, isFuture } from '../lib/utils';
import './HabitDetail.css';

export function HabitDetail() {
    const { habitId } = useParams<{ habitId: string }>();
    const navigate = useNavigate();

    const { getHabitById, updateHabit, archiveHabit, unarchiveHabit, isUpdating, isArchiving } = useHabits();

    const today = new Date();
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const habit = habitId ? getHabitById(habitId) : undefined;
    const { checkIns } = useMonthCheckIns(currentYear, currentMonth);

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

    // Calculate monthly progress for this habit
    const monthlyProgress = useMemo(() => {
        if (!habit) return 0;

        const daysInMonth = getDaysInMonth(currentYear, currentMonth);
        let scheduled = 0;
        let completed = 0;

        daysInMonth.forEach((date) => {
            if (!isPast(date) && !isToday(date)) return;

            const isScheduled = isHabitScheduledForDay(habit.frequency, habit.custom_days, date);
            if (!isScheduled) return;

            scheduled++;
            const dateStr = formatDate(date);
            const isComplete = checkIns.some(
                (c) => c.habit_id === habit.id && c.date === dateStr
            );
            if (isComplete) completed++;
        });

        if (scheduled === 0) return 0;
        return Math.round((completed / scheduled) * 100);
    }, [habit, checkIns, currentYear, currentMonth]);

    const getDayStatus = useCallback(
        (date: Date) => {
            if (!habit) return 'not-scheduled' as const;

            const isScheduled = isHabitScheduledForDay(
                habit.frequency,
                habit.custom_days,
                date
            );

            if (!isScheduled) return 'not-scheduled' as const;
            if (isFuture(date)) return 'future' as const;

            const dateStr = formatDate(date);
            const isComplete = checkIns.some(
                (c) => c.habit_id === habit.id && c.date === dateStr
            );

            return isComplete ? 'completed' as const : 'missed' as const;
        },
        [habit, checkIns]
    );

    const handleUpdateHabit = async (data: Record<string, unknown>) => {
        if (!habitId) return;
        await updateHabit({ id: habitId, ...data });
        setIsEditModalOpen(false);
    };

    const handleArchive = async () => {
        if (!habitId) return;
        await archiveHabit(habitId);
        navigate('/dashboard');
    };

    const handleUnarchive = async () => {
        if (!habitId) return;
        await unarchiveHabit(habitId);
    };

    if (!habit) {
        return (
            <div className="habit-detail page">
                <div className="container">
                    <div className="empty-state">
                        <p>Habit not found</p>
                        <Button variant="secondary" onClick={() => navigate('/dashboard')}>
                            Go back
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    const getFrequencyLabel = () => {
        if (habit.frequency === 'daily') return 'Every day';
        if (habit.custom_days && habit.custom_days.length > 0) {
            const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            return habit.custom_days.map((d) => dayNames[d]).join(', ');
        }
        return '';
    };

    return (
        <div className="habit-detail page">
            <div className="container">
                <header className="habit-detail-header">
                    <button
                        type="button"
                        className="back-button"
                        onClick={() => navigate(-1)}
                        aria-label="Go back"
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditModalOpen(true)}
                    >
                        Edit
                    </Button>
                </header>

                <section className="habit-detail-info">
                    <div
                        className="habit-detail-color"
                        style={{ backgroundColor: habit.color }}
                        aria-hidden="true"
                    />
                    <h1 className="habit-detail-name">{habit.name}</h1>
                    {habit.description && (
                        <p className="habit-detail-description">{habit.description}</p>
                    )}
                    <span className="habit-detail-frequency">{getFrequencyLabel()}</span>

                    {habit.is_archived && (
                        <div className="habit-detail-archived-badge">
                            Archived
                        </div>
                    )}
                </section>

                <section className="section habit-detail-progress">
                    <div className="progress-card">
                        <ProgressRing
                            percentage={monthlyProgress}
                            size={80}
                            strokeWidth={6}
                        />
                        <div className="progress-card-text">
                            <h3>Monthly Progress</h3>
                            <p>
                                {monthlyProgress >= 80
                                    ? 'Outstanding consistency!'
                                    : monthlyProgress >= 50
                                        ? 'Great momentum!'
                                        : 'Keep showing up!'}
                            </p>
                        </div>
                    </div>
                </section>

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

                <section className="section habit-detail-actions">
                    {habit.is_archived ? (
                        <Button
                            variant="secondary"
                            leftIcon={<RotateCcw size={18} />}
                            onClick={handleUnarchive}
                            isLoading={isArchiving}
                        >
                            Restore habit
                        </Button>
                    ) : (
                        <Button
                            variant="secondary"
                            leftIcon={<Archive size={18} />}
                            onClick={handleArchive}
                            isLoading={isArchiving}
                        >
                            Archive habit
                        </Button>
                    )}
                </section>
            </div>

            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit habit"
            >
                <HabitForm
                    habit={habit}
                    onSubmit={handleUpdateHabit}
                    onCancel={() => setIsEditModalOpen(false)}
                    isLoading={isUpdating}
                />
            </Modal>
        </div>
    );
}
