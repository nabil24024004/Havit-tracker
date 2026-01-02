import './ProgressRing.css';

interface ProgressRingProps {
    percentage: number;
    size?: number;
    strokeWidth?: number;
    label?: string;
    showPercentage?: boolean;
}

export function ProgressRing({
    percentage,
    size = 120,
    strokeWidth = 8,
    label,
    showPercentage = true,
}: ProgressRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="progress-ring-container" style={{ width: size, height: size }}>
            <svg
                className="progress-ring"
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                role="progressbar"
            >
                {/* Background circle */}
                <circle
                    className="progress-ring-bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress circle */}
                <circle
                    className="progress-ring-fill"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>

            <div className="progress-ring-content">
                {showPercentage && (
                    <span className="progress-ring-value">{Math.round(percentage)}%</span>
                )}
                {label && <span className="progress-ring-label">{label}</span>}
            </div>
        </div>
    );
}
