import { type ClassValue, clsx } from 'clsx';

/**
 * Utility function to conditionally join class names
 */
export function cn(...inputs: ClassValue[]): string {
    return clsx(inputs);
}

/**
 * Format a date to YYYY-MM-DD
 */
export function formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
}

/**
 * Get the start and end of a month
 */
export function getMonthBounds(year: number, month: number) {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    return { start, end };
}

/**
 * Get all days in a month
 */
export function getDaysInMonth(year: number, month: number): Date[] {
    const days: Date[] = [];
    const { end } = getMonthBounds(year, month);

    for (let day = 1; day <= end.getDate(); day++) {
        days.push(new Date(year, month, day));
    }

    return days;
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date, date2: Date): boolean {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
    return isSameDay(date, new Date());
}

/**
 * Check if a date is in the past (before today)
 */
export function isPast(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate < today;
}

/**
 * Check if a date is in the future (after today)
 */
export function isFuture(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate > today;
}

/**
 * Get the day of week (0 = Sunday, 6 = Saturday)
 */
export function getDayOfWeek(date: Date): number {
    return date.getDay();
}

/**
 * Check if a habit is scheduled for a specific day
 */
export function isHabitScheduledForDay(
    frequency: 'daily' | 'custom',
    customDays: number[] | null,
    date: Date
): boolean {
    if (frequency === 'daily') {
        return true;
    }

    if (frequency === 'custom' && customDays) {
        const dayOfWeek = getDayOfWeek(date);
        return customDays.includes(dayOfWeek);
    }

    return false;
}

/**
 * Calculate completion percentage
 */
export function calculateCompletionPercentage(
    completed: number,
    total: number
): number {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
}

/**
 * Get month name
 */
export function getMonthName(month: number): string {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month];
}

/**
 * Get short day names
 */
export function getShortDayNames(): string[] {
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
}

/**
 * Get day initials
 */
export function getDayInitials(): string[] {
    return ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout> | null = null;

    return function executedFunction(...args: Parameters<T>) {
        const later = () => {
            timeout = null;
            func(...args);
        };

        if (timeout) {
            clearTimeout(timeout);
        }
        timeout = setTimeout(later, wait);
    };
}

/**
 * Generate a simple unique ID
 */
export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
