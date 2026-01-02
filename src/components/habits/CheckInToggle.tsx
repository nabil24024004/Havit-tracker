import { useState } from 'react';
import { Check } from 'lucide-react';
import './CheckInToggle.css';

interface CheckInToggleProps {
    checked: boolean;
    onToggle: () => Promise<void> | void;
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    color?: string;
}

export function CheckInToggle({
    checked,
    onToggle,
    disabled = false,
    size = 'md',
    color,
}: CheckInToggleProps) {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = async () => {
        if (disabled || isAnimating) return;

        setIsAnimating(true);

        try {
            await onToggle();
        } finally {
            // Allow animation to complete
            setTimeout(() => setIsAnimating(false), 300);
        }
    };

    const style = color
        ? ({
            '--toggle-color': color,
            '--toggle-color-light': `${color}20`,
        } as React.CSSProperties)
        : undefined;

    return (
        <button
            type="button"
            className={`check-toggle check-toggle-${size} ${checked ? 'checked' : ''} ${isAnimating ? 'animating' : ''}`}
            onClick={handleClick}
            disabled={disabled}
            style={style}
            aria-label={checked ? 'Mark as not complete' : 'Mark as complete'}
            aria-pressed={checked}
        >
            <Check className="check-icon" aria-hidden="true" />
        </button>
    );
}
