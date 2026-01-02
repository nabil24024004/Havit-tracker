import { useMemo } from 'react';
import { getDailyQuote } from '../data/motivations';

export function useMotivation() {
    const quote = useMemo(() => getDailyQuote(), []);

    return {
        quote,
    };
}
