import { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotivationModule } from '../components/dashboard/MotivationModule';
import { HabitManager } from '../components/dashboard/HabitManager';
import { WeekTable } from '../components/dashboard/WeekTable';
import { MonthTable } from '../components/dashboard/MonthTable';
import { MonthCards } from '../components/dashboard/MonthCards';
import { MilestoneTable } from '../components/dashboard/MilestoneTable';
import { PatternInsights } from '../components/dashboard/PatternInsights';
import { AddHabitModal } from '../components/dashboard/AddHabitModal';

export function Dashboard() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    return (
        <div className="bento-dashboard">
            {/* Header Row */}
            <div className="bento-card bento-sm bento-h-sm">
                <MotivationModule />
            </div>

            <div className="bento-card bento-lg bento-h-auto" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
                <div style={{ flex: 1 }}>
                    <HabitManager onAddClick={() => setIsAddModalOpen(true)} />
                </div>
                <Link to="/settings" className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}>
                    <SettingsIcon size={16} />
                </Link>
            </div>

            {/* Week Overview - Core Power Feature */}
            <div className="bento-card bento-xl">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Week Overview</h2>
                    <span className="text-xs uppercase text-muted">Current Week</span>
                </div>
                <WeekTable />
            </div>

            {/* Month Log */}
            <div className="bento-card bento-md bento-h-lg">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Full Month Log</h2>
                </div>
                <MonthTable />
            </div>

            {/* Milestones */}
            <div className="bento-card bento-md bento-h-lg">
                <MilestoneTable />
            </div>

            {/* Year Overview */}
            <div className="bento-card bento-lg">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Year Overview</h2>
                    <span className="text-xs uppercase text-muted">{new Date().getFullYear()}</span>
                </div>
                <MonthCards />
            </div>

            {/* Pattern Insights */}
            <div className="bento-card bento-sm">
                <PatternInsights />
            </div>

            {/* Add Habit Modal */}
            <AddHabitModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
}
