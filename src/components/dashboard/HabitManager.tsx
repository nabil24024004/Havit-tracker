import { useState } from 'react';
import { MoreVertical, Trash2, Archive, X, Plus } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';

interface HabitManagerProps {
    onAddClick: () => void;
}

export function HabitManager({ onAddClick }: HabitManagerProps) {
    const { habits, archiveHabit, deleteHabit } = useHabits();
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

    const handleArchive = async (habitId: string) => {
        await archiveHabit(habitId);
        setActiveMenu(null);
    };

    const handleDelete = async (habitId: string) => {
        await deleteHabit(habitId);
        setConfirmDelete(null);
        setActiveMenu(null);
    };

    // Close menu when clicking outside
    const handleBackdropClick = () => {
        setActiveMenu(null);
    };

    return (
        <>
            {activeMenu && (
                <div
                    style={{ position: 'fixed', inset: 0, zIndex: 998 }}
                    onClick={handleBackdropClick}
                />
            )}

            <div className="habit-manager">
                <div className="habit-manager-header">
                    <span className="text-xs uppercase text-muted">Habits</span>
                    <span className="text-sm text-secondary">{habits.length}/10</span>
                </div>

                <div className="habit-manager-grid">
                    {habits.map((habit) => (
                        <div key={habit.id} className="habit-item">
                            <span className="habit-item-icon">{habit.icon || '○'}</span>
                            <span className="habit-item-name">{habit.name}</span>
                            <button
                                type="button"
                                className="habit-item-menu"
                                onClick={() => setActiveMenu(activeMenu === habit.id ? null : habit.id)}
                                aria-label="Habit options"
                            >
                                <MoreVertical size={14} />
                            </button>

                            {activeMenu === habit.id && (
                                <div className="habit-menu">
                                    <button
                                        type="button"
                                        className="habit-menu-item"
                                        onClick={() => handleArchive(habit.id)}
                                    >
                                        <Archive size={14} />
                                        Archive
                                    </button>
                                    <button
                                        type="button"
                                        className="habit-menu-item danger"
                                        onClick={() => setConfirmDelete(habit.id)}
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}

                    <button
                        type="button"
                        className="habit-item habit-item-add"
                        onClick={onAddClick}
                    >
                        <Plus size={16} />
                        <span>Add</span>
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {confirmDelete && (
                <div className="confirm-modal-overlay" onClick={() => setConfirmDelete(null)}>
                    <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="confirm-modal-header">
                            <h3>Delete Habit?</h3>
                            <button type="button" className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>
                                <X size={18} />
                            </button>
                        </div>
                        <p className="text-secondary text-sm">
                            This will permanently remove the habit and all its check-in history.
                        </p>
                        <div className="confirm-modal-actions">
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => setConfirmDelete(null)}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleDelete(confirmDelete)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .habit-manager {
          width: 100%;
        }

        .habit-manager-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-3);
        }

        .habit-manager-grid {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .habit-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          font-size: var(--text-sm);
          color: var(--text-secondary);
        }

        .habit-item:hover {
          border-color: var(--border-default);
        }

        .habit-item-icon {
          font-size: var(--text-base);
        }

        .habit-item-name {
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .habit-item-menu {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: transparent;
          border: none;
          border-radius: var(--radius-sm);
          cursor: pointer;
          color: var(--text-muted);
          margin-left: var(--space-1);
          transition: all var(--transition-fast);
        }

        .habit-item-menu:hover {
          background: var(--bg-active);
          color: var(--text-primary);
        }

        .habit-item-add {
          border-style: dashed;
          color: var(--text-muted);
          cursor: pointer;
        }

        .habit-item-add:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
          background: var(--accent-dim);
        }

        .habit-menu {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: var(--space-1);
          background: var(--bg-surface);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-md);
          padding: var(--space-1);
          z-index: 999;
          min-width: 120px;
          box-shadow: var(--shadow-lg);
        }

        .habit-menu-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: transparent;
          border: none;
          border-radius: var(--radius-sm);
          font-size: var(--text-sm);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .habit-menu-item:hover {
          background: var(--bg-hover);
          color: var(--text-primary);
        }

        .habit-menu-item.danger {
          color: #ef4444;
        }

        .habit-menu-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .confirm-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--space-4);
        }

        .confirm-modal {
          background: var(--bg-surface);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-xl);
          width: 100%;
          max-width: 360px;
          padding: var(--space-5);
        }

        .confirm-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }

        .confirm-modal-header h3 {
          font-size: var(--text-lg);
          font-weight: var(--weight-semibold);
        }

        .confirm-modal-actions {
          display: flex;
          gap: var(--space-3);
          justify-content: flex-end;
          margin-top: var(--space-6);
        }

        .btn-danger {
          background: #ef4444;
          color: white;
          border: none;
        }

        .btn-danger:hover:not(:disabled) {
          background: #dc2626;
        }
      `}</style>
        </>
    );
}
