import { useMemo } from 'react';
import { useCheckIns } from '../../hooks/useCheckIns';
import { useHabits } from '../../hooks/useHabits';
import { formatDate, isHabitScheduledForDay, getDaysInMonth } from '../../lib/utils';

const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export function MonthCards() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const { habits } = useHabits();

    // Get check-ins for the entire year
    const yearStart = new Date(currentYear, 0, 1);
    const yearEnd = new Date(currentYear, 11, 31);
    const { checkIns } = useCheckIns({ startDate: yearStart, endDate: yearEnd });

    // Calculate monthly completion percentages
    const monthlyData = useMemo(() => {
        return MONTHS.map((monthName, monthIndex) => {
            const monthDays = getDaysInMonth(currentYear, monthIndex);
            const isFuture = monthIndex > currentMonth;
            const isCurrent = monthIndex === currentMonth;

            if (isFuture || habits.length === 0) {
                return { name: monthName, percentage: 0, isFuture, isCurrent };
            }

            let totalScheduled = 0;
            let totalCompleted = 0;

            monthDays.forEach((date) => {
                // Only count days up to today
                if (date > today) return;

                habits.forEach((habit) => {
                    if (isHabitScheduledForDay(habit.frequency, habit.custom_days, date)) {
                        totalScheduled++;
                        const dateStr = formatDate(date);
                        const isComplete = checkIns.some(
                            (c) => c.habit_id === habit.id && c.date === dateStr
                        );
                        if (isComplete) totalCompleted++;
                    }
                });
            });

            const percentage = totalScheduled > 0
                ? Math.round((totalCompleted / totalScheduled) * 100)
                : 0;

            return { name: monthName, percentage, isFuture, isCurrent };
        });
    }, [habits, checkIns, currentMonth, currentYear]);

    return (
        <div className="month-cards-grid">
            {monthlyData.map((month) => (
                <div
                    key={month.name}
                    className={`month-card ${month.isCurrent ? 'is-current' : ''} ${month.isFuture ? 'is-future' : ''}`}
                >
                    <div className="month-card-name">{month.name}</div>
                    <div className="month-card-value">
                        {month.isFuture ? '—' : `${month.percentage}%`}
                    </div>
                    <div className="month-card-strip">
                        <div
                            className="month-card-strip-fill"
                            style={{ width: `${month.percentage}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
