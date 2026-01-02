import { useMemo } from 'react';
import { getDailyMotivation } from '../data/motivations';

export function useMotivation() {
    const quote = useMemo(() => getDailyMotivation(), []);

    return {
        quote,
    };
}
