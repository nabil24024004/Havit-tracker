import { Sparkles } from 'lucide-react';
import { useMotivation } from '../../hooks/useMotivation';
import './MotivationBanner.css';

export function MotivationBanner() {
    const { quote } = useMotivation();

    return (
        <div className="motivation-banner" role="banner">
            <div className="motivation-icon" aria-hidden="true">
                <Sparkles size={18} />
            </div>
            <p className="motivation-text">{quote.text}</p>
        </div>
    );
}
