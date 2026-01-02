import { useMemo } from 'react';
import { getDaysInMonth, getDayInitials, isToday, formatDate } from '../../lib/utils';
import './MonthlyCalendar.css';

type DayStatus = 'completed' | 'missed' | 'future' | 'not-scheduled' | 'empty';

interface MonthlyCalendarProps {
    year: number;
    month: number;
    getDayStatus: (date: Date) => DayStatus;
    onDayClick?: (date: Date) => void;
}

export function MonthlyCalendar({
    year,
    month,
    getDayStatus,
    onDayClick,
}: MonthlyCalendarProps) {
    const dayInitials = getDayInitials();

    const calendarDays = useMemo(() => {
        const days = getDaysInMonth(year, month);
        const firstDayOfWeek = new Date(year, month, 1).getDay();

        // Add empty cells for days before the first of the month
        const emptyCells: { date: null; status: 'empty' }[] = Array(firstDayOfWeek)
            .fill(null)
            .map(() => ({ date: null, status: 'empty' as const }));

        const dayCells = days.map((date) => ({
            date,
            status: getDayStatus(date),
        }));

        return [...emptyCells, ...dayCells];
    }, [year, month, getDayStatus]);

    return (
        <div className="monthly-calendar">
            {/* Header row with day names */}
            <div className="calendar-header" role="row">
                {dayInitials.map((day, i) => (
                    <div key={i} className="calendar-header-day" role="columnheader">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="calendar-grid" role="grid">
                {calendarDays.map((cell, index) => {
                    if (!cell.date) {
                        return <div key={`empty-${index}`} className="calendar-day empty" role="gridcell" />;
                    }

                    const dateStr = formatDate(cell.date);
                    const dayNumber = cell.date.getDate();
                    const isTodayDate = isToday(cell.date);

                    return (
                        <button
                            key={dateStr}
                            type="button"
                            className={`calendar-day ${cell.status} ${isTodayDate ? 'today' : ''}`}
                            onClick={() => onDayClick?.(cell.date!)}
                            role="gridcell"
                            aria-label={`${cell.date.toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric'
                            })}, ${cell.status}`}
                        >
                            {dayNumber}
                        </button>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="legend-dot completed" />
                    <span>Completed</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot missed" />
                    <span>Missed</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot not-scheduled" />
                    <span>Not scheduled</span>
                </div>
            </div>
        </div>
    );
}
