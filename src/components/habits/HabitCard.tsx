import { useNavigate } from 'react-router-dom';
import { CheckInToggle } from './CheckInToggle';
import type { Habit } from '../../types/database';
import './HabitCard.css';

interface HabitCardProps {
    habit: Habit;
    isCheckedIn: boolean;
    onToggle: () => Promise<void>;
    isToggling?: boolean;
    showProgress?: boolean;
    progressPercent?: number;
}

export function HabitCard({
    habit,
    isCheckedIn,
    onToggle,
    isToggling = false,
    showProgress = true,
    progressPercent = 0,
}: HabitCardProps) {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/habits/${habit.id}`);
    };

    const handleToggleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    const getFrequencyLabel = () => {
        if (habit.frequency === 'daily') return 'Every day';
        if (habit.custom_days && habit.custom_days.length > 0) {
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const days = habit.custom_days.map((d) => dayNames[d]).join(', ');
            return days;
        }
        return '';
    };

    return (
        <div
            className="habit-card"
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick();
                }
            }}
            style={{ '--habit-color': habit.color } as React.CSSProperties}
        >
            <div className="habit-card-indicator" aria-hidden="true" />

            <div className="habit-card-content">
                <div className="habit-card-main">
                    <h3 className="habit-card-name">{habit.name}</h3>
                    {habit.description && (
                        <p className="habit-card-description">{habit.description}</p>
                    )}
                    <span className="habit-card-frequency">{getFrequencyLabel()}</span>
                </div>

                {showProgress && progressPercent > 0 && (
                    <div className="habit-card-progress">
                        <div
                            className="habit-card-progress-bar"
                            style={{ width: `${progressPercent}%` }}
                            aria-label={`${progressPercent}% complete this month`}
                        />
                    </div>
                )}
            </div>

            <div className="habit-card-toggle" onClick={handleToggleClick}>
                <CheckInToggle
                    checked={isCheckedIn}
                    onToggle={onToggle}
                    disabled={isToggling}
                    color={habit.color}
                />
            </div>
        </div>
    );
}
