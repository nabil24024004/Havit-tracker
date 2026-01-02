import { useState } from 'react';
import { Button } from '../ui/Button';
import type { Habit, HabitInsert, HabitUpdate } from '../../types/database';
import './HabitForm.css';

// Predefined color palette
const COLORS = [
    '#8B7355', // Primary brown
    '#9CAF88', // Sage green
    '#B4A7D6', // Lavender
    '#E6B8A2', // Peach
    '#A8C5DB', // Dusty blue
    '#D4A574', // Terracotta
    '#C9B1FF', // Soft purple
    '#9DC3E6', // Sky blue
];

const DAYS = [
    { value: 0, label: 'Sun' },
    { value: 1, label: 'Mon' },
    { value: 2, label: 'Tue' },
    { value: 3, label: 'Wed' },
    { value: 4, label: 'Thu' },
    { value: 5, label: 'Fri' },
    { value: 6, label: 'Sat' },
];

interface HabitFormProps {
    habit?: Habit;
    onSubmit: (data: Omit<HabitInsert, 'user_id'> | HabitUpdate) => Promise<void>;
    onCancel: () => void;
    isLoading?: boolean;
}

export function HabitForm({ habit, onSubmit, onCancel, isLoading = false }: HabitFormProps) {
    const isEditing = !!habit;

    const [name, setName] = useState(habit?.name || '');
    const [description, setDescription] = useState(habit?.description || '');
    const [frequency, setFrequency] = useState<'daily' | 'custom'>(habit?.frequency || 'daily');
    const [customDays, setCustomDays] = useState<number[]>(habit?.custom_days || [1, 2, 3, 4, 5]);
    const [color, setColor] = useState(habit?.color || COLORS[0]);
    const [error, setError] = useState('');

    const handleDayToggle = (day: number) => {
        setCustomDays((prev) =>
            prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort()
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('Please enter a habit name');
            return;
        }

        if (frequency === 'custom' && customDays.length === 0) {
            setError('Please select at least one day');
            return;
        }

        const data = {
            name: name.trim(),
            description: description.trim() || null,
            frequency,
            custom_days: frequency === 'custom' ? customDays : null,
            color,
        };

        try {
            await onSubmit(data);
        } catch (err) {
            setError('Something went wrong. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="habit-form">
            <div className="form-group">
                <label htmlFor="habit-name" className="label">
                    Habit name
                </label>
                <input
                    id="habit-name"
                    type="text"
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Morning meditation"
                    maxLength={100}
                    autoFocus
                />
            </div>

            <div className="form-group">
                <label htmlFor="habit-description" className="label">
                    Description <span className="text-muted">(optional)</span>
                </label>
                <input
                    id="habit-description"
                    type="text"
                    className="input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="A short note about this habit"
                    maxLength={200}
                />
            </div>

            <div className="form-group">
                <label className="label">Frequency</label>
                <div className="frequency-options">
                    <button
                        type="button"
                        className={`frequency-option ${frequency === 'daily' ? 'active' : ''}`}
                        onClick={() => setFrequency('daily')}
                    >
                        Every day
                    </button>
                    <button
                        type="button"
                        className={`frequency-option ${frequency === 'custom' ? 'active' : ''}`}
                        onClick={() => setFrequency('custom')}
                    >
                        Custom days
                    </button>
                </div>

                {frequency === 'custom' && (
                    <div className="day-selector">
                        {DAYS.map(({ value, label }) => (
                            <button
                                key={value}
                                type="button"
                                className={`day-button ${customDays.includes(value) ? 'active' : ''}`}
                                onClick={() => handleDayToggle(value)}
                                aria-pressed={customDays.includes(value)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="form-group">
                <label className="label">Color</label>
                <div className="color-picker">
                    {COLORS.map((c) => (
                        <button
                            key={c}
                            type="button"
                            className={`color-option ${color === c ? 'active' : ''}`}
                            style={{ backgroundColor: c }}
                            onClick={() => setColor(c)}
                            aria-label={`Select color ${c}`}
                            aria-pressed={color === c}
                        />
                    ))}
                </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={isLoading}>
                    {isEditing ? 'Save changes' : 'Create habit'}
                </Button>
            </div>
        </form>
    );
}
