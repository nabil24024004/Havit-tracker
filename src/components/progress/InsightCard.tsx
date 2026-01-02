import './InsightCard.css';

interface InsightCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: React.ReactNode;
}

export function InsightCard({ title, value, subtitle, icon }: InsightCardProps) {
    return (
        <div className="insight-card">
            {icon && <div className="insight-card-icon">{icon}</div>}
            <div className="insight-card-content">
                <span className="insight-card-title">{title}</span>
                <span className="insight-card-value">{value}</span>
                {subtitle && <span className="insight-card-subtitle">{subtitle}</span>}
            </div>
        </div>
    );
}
