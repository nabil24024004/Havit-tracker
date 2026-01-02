import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';

const HABIT_ICONS = ['📚', '💪', '🧘', '💧', '🏃', '✍️', '🎯', '💤', '🥗', '🎨'];

interface AddHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddHabitModal({ isOpen, onClose }: AddHabitModalProps) {
    const { createHabit, isCreating } = useHabits();
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('📚');
    const [frequency, setFrequency] = useState<'daily' | 'custom'>('daily');
    const [customDays, setCustomDays] = useState<number[]>([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        await createHabit({
            name: name.trim(),
            icon,
            frequency,
            custom_days: frequency === 'custom' ? customDays : null,
        });

        // Reset and close
        setName('');
        setIcon('📚');
        setFrequency('daily');
        setCustomDays([]);
        onClose();
    };

    const toggleDay = (day: number) => {
        setCustomDays((prev) =>
            prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
        );
    };

    if (!isOpen) return null;

    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Add Habit</h3>
                    <button type="button" className="btn btn-ghost" onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="label">Habit Name</label>
                        <input
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Read 30 minutes"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Icon</label>
                        <div className="icon-grid">
                            {HABIT_ICONS.map((emoji) => (
                                <button
                                    key={emoji}
                                    type="button"
                                    className={`icon-btn ${icon === emoji ? 'is-selected' : ''}`}
                                    onClick={() => setIcon(emoji)}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Frequency</label>
                        <div className="frequency-options">
                            <button
                                type="button"
                                className={`btn ${frequency === 'daily' ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={() => setFrequency('daily')}
                            >
                                Daily
                            </button>
                            <button
                                type="button"
                                className={`btn ${frequency === 'custom' ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={() => setFrequency('custom')}
                            >
                                Custom Days
                            </button>
                        </div>
                    </div>

                    {frequency === 'custom' && (
                        <div className="form-group">
                            <label className="label">Select Days</label>
                            <div className="day-selector">
                                {dayLabels.map((label, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        className={`day-btn ${customDays.includes(index) ? 'is-selected' : ''}`}
                                        onClick={() => toggleDay(index)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="modal-actions">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={!name.trim() || isCreating}
                        >
                            {isCreating ? 'Adding...' : 'Add Habit'}
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: var(--z-modal);
          padding: var(--space-4);
        }
        
        .modal-content {
          background: var(--bg-surface);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-xl);
          width: 100%;
          max-width: 420px;
          padding: var(--space-5);
        }
        
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-5);
        }
        
        .modal-header h3 {
          font-size: var(--text-lg);
          font-weight: var(--weight-semibold);
        }
        
        .form-group {
          margin-bottom: var(--space-4);
        }
        
        .icon-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: var(--space-2);
        }
        
        .icon-btn {
          width: 100%;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--text-xl);
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        
        .icon-btn:hover {
          border-color: var(--border-default);
        }
        
        .icon-btn.is-selected {
          border-color: var(--accent-primary);
          background: var(--accent-dim);
        }
        
        .frequency-options {
          display: flex;
          gap: var(--space-2);
        }
        
        .frequency-options .btn {
          flex: 1;
        }
        
        .day-selector {
          display: flex;
          gap: var(--space-2);
        }
        
        .day-btn {
          flex: 1;
          padding: var(--space-2);
          font-size: var(--text-xs);
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        
        .day-btn:hover {
          border-color: var(--border-default);
        }
        
        .day-btn.is-selected {
          border-color: var(--accent-primary);
          background: var(--accent-dim);
          color: var(--text-primary);
        }
        
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-3);
          margin-top: var(--space-6);
        }
      `}</style>
        </div>
    );
}
