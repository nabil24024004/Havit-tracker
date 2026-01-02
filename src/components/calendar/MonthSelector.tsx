import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonthName } from '../../lib/utils';
import './MonthSelector.css';

interface MonthSelectorProps {
    year: number;
    month: number;
    onPrevious: () => void;
    onNext: () => void;
    canGoNext?: boolean;
}

export function MonthSelector({
    year,
    month,
    onPrevious,
    onNext,
    canGoNext = true,
}: MonthSelectorProps) {
    const monthName = getMonthName(month);

    return (
        <div className="month-selector">
            <button
                type="button"
                className="month-nav-btn"
                onClick={onPrevious}
                aria-label="Previous month"
            >
                <ChevronLeft size={20} />
            </button>

            <h2 className="month-display">
                {monthName} {year}
            </h2>

            <button
                type="button"
                className="month-nav-btn"
                onClick={onNext}
                disabled={!canGoNext}
                aria-label="Next month"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
}
