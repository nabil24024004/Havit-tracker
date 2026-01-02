import { Leaf } from 'lucide-react';
import { HabitCard } from './HabitCard';
import type { Habit } from '../../types/database';
import './HabitList.css';

interface HabitListProps {
    habits: Habit[];
    checkInStatus: Map<string, boolean>;
    onToggle: (habitId: string) => Promise<void>;
    isToggling?: boolean;
    getProgress?: (habitId: string) => number;
}

export function HabitList({
    habits,
    checkInStatus,
    onToggle,
    isToggling = false,
    getProgress,
}: HabitListProps) {
    if (habits.length === 0) {
        return (
            <div className="empty-state">
                <Leaf aria-hidden="true" />
                <h3>No habits yet</h3>
                <p>Create your first habit to start building momentum.</p>
            </div>
        );
    }

    return (
        <ul className="habit-list" role="list">
            {habits.map((habit, index) => (
                <li
                    key={habit.id}
                    className="habit-list-item animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    <HabitCard
                        habit={habit}
                        isCheckedIn={checkInStatus.get(habit.id) || false}
                        onToggle={() => onToggle(habit.id)}
                        isToggling={isToggling}
                        progressPercent={getProgress?.(habit.id) || 0}
                    />
                </li>
            ))}
        </ul>
    );
}
