import { useMemo } from 'react';
import { Calendar } from 'lucide-react';
import { getDailyMotivation } from '../../data/motivations';

export function MotivationModule() {
    const today = new Date();
    const quote = useMemo(() => getDailyMotivation(), []);

    // Calculate days left in month
    const daysLeftInMonth = useMemo(() => {
        const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        return lastDayOfMonth.getDate() - today.getDate();
    }, []);

    const monthName = today.toLocaleDateString('en-US', { month: 'long' });

    return (
        <div className="motivation-module">
            <p className="motivation-quote">{quote.text}</p>

            <div className="motivation-countdown">
                <Calendar size={14} />
                <span>
                    <span className="motivation-countdown-value">{daysLeftInMonth}</span>
                    {' '}days left in {monthName}
                </span>
            </div>
        </div>
    );
}
