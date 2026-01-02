import { useState } from 'react';
import { MoreHorizontal, Trash2, Archive, X } from 'lucide-react';
import { useHabits } from '../../hooks/useHabits';

export function HabitStrip() {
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

    if (habits.length === 0) {
        return (
            <div className="habit-strip">
                <div className="habit-chip">
                    <span className="text-muted">No habits yet — add your first one</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="habit-strip">
                {habits.map((habit) => (
                    <div key={habit.id} className="habit-chip-wrapper">
                        <div className="habit-chip">
                            <span className="habit-chip-icon">{habit.icon || '○'}</span>
                            <span>{habit.name}</span>
                            <button
                                type="button"
                                className="habit-chip-menu"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveMenu(activeMenu === habit.id ? null : habit.id);
                                }}
                                aria-label="Habit options"
                            >
                                <MoreHorizontal size={14} />
                            </button>
                        </div>

                        {activeMenu === habit.id && (
                            <div className="habit-dropdown">
                                <button
                                    type="button"
                                    className="habit-dropdown-item"
                                    onClick={() => handleArchive(habit.id)}
                                >
                                    <Archive size={14} />
                                    <span>Archive</span>
                                </button>
                                <button
                                    type="button"
                                    className="habit-dropdown-item danger"
                                    onClick={() => setConfirmDelete(habit.id)}
                                >
                                    <Trash2 size={14} />
                                    <span>Delete</span>
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Delete Confirmation Modal */}
            {confirmDelete && (
                <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '360px' }}>
                        <div className="modal-header">
                            <h3>Delete Habit?</h3>
                            <button type="button" className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>
                                <X size={18} />
                            </button>
                        </div>
                        <p className="text-secondary" style={{ marginBottom: 'var(--space-6)' }}>
                            This will permanently remove the habit and all its check-in history. This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => setConfirmDelete(null)}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn"
                                style={{ background: '#ef4444', color: 'white' }}
                                onClick={() => handleDelete(confirmDelete)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .habit-chip-wrapper {
          position: relative;
          z-index: 100;
        }

        .habit-chip-menu {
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
          opacity: 0;
          transition: all var(--transition-fast);
        }

        .habit-chip:hover .habit-chip-menu {
          opacity: 1;
        }

        .habit-chip-menu:hover {
          background: var(--bg-active);
          color: var(--text-primary);
        }

        .habit-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: var(--space-1);
          background: var(--bg-elevated);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-md);
          padding: var(--space-1);
          z-index: 9999;
          min-width: 120px;
          box-shadow: var(--shadow-lg);
        }

        .habit-dropdown-item {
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

        .habit-dropdown-item:hover {
          background: var(--bg-hover);
          color: var(--text-primary);
        }

        .habit-dropdown-item.danger {
          color: #ef4444;
        }

        .habit-dropdown-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }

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
          padding: var(--space-5);
        }
        
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        
        .modal-header h3 {
          font-size: var(--text-lg);
          font-weight: var(--weight-semibold);
        }
      `}</style>
        </>
    );
}
