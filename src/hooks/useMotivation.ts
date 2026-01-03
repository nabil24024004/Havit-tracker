import { useState, useEffect } from 'react';
import { getDailyMotivation } from '../data/motivations';
import type { Motivation } from '../data/motivations';

export function useMotivation() {
    // Initialize with current quote
    const [quote, setQuote] = useState<Motivation>(() => getDailyMotivation());

    useEffect(() => {
        // Update check function
        const updateQuote = () => {
            const newQuote = getDailyMotivation();
            setQuote((prev: Motivation) => {
                // Only update if text effectively changed
                if (prev.text !== newQuote.text) return newQuote;
                return prev;
            });
        };

        // Check every minute if we need to rotate (since we rotate every 15 mins)
        const interval = setInterval(updateQuote, 60000);

        // Also update immediately on visibility change to ensure fresh content
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                updateQuote();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            clearInterval(interval);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    return {
        quote,
    };
}
