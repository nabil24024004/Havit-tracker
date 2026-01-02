// Stoic, grounded motivational quotes for daily rotation
// The tone is effortful, serious, and focused - never playful

interface Motivation {
    text: string;
    author?: string;
}

const motivations: Motivation[] = [
    { text: "The more you put in, the more you get out." },
    { text: "Discipline is choosing between what you want now and what you want most." },
    { text: "Small daily improvements lead to stunning results." },
    { text: "You don't rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
    { text: "The obstacle in the path becomes the path.", author: "Marcus Aurelius" },
    { text: "What stands in the way becomes the way." },
    { text: "Consistency beats intensity." },
    { text: "We are what we repeatedly do." },
    { text: "The work you do when you don't feel like doing it is the work that counts the most." },
    { text: "Progress, not perfection." },
    { text: "Show up. Every single day." },
    { text: "Your future self is watching you right now through memories." },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now." },
    { text: "Success is the sum of small efforts repeated day in and day out." },
    { text: "Don't count the days. Make the days count." },
    { text: "Action expresses priorities." },
    { text: "How you do anything is how you do everything." },
    { text: "Excellence is not an act, but a habit.", author: "Aristotle" },
    { text: "The pain of discipline is far less than the pain of regret." },
    { text: "You cannot change your destination overnight, but you can change your direction." },
    { text: "First forget inspiration. Habit is more dependable." },
    { text: "Motivation gets you going. Habit keeps you growing." },
    { text: "Be patient with yourself. Self-growth is tender; it's holy ground." },
    { text: "The secret of getting ahead is getting started." },
    { text: "It's not what we do once in a while that shapes our lives. It's what we do consistently." },
    { text: "Dripping water hollows out stone, not through force but through persistence." },
    { text: "Every action you take is a vote for the type of person you wish to become." },
    { text: "You will never change your life until you change something you do daily." },
    { text: "Start where you are. Use what you have. Do what you can." },
    { text: "The chains of habit are too weak to be felt until they are too strong to be broken." },
    { text: "Discipline is the bridge between goals and accomplishment." },
];

/**
 * Get the daily motivation quote based on the current day of the year
 * This ensures all users see the same quote on the same day
 */
export function getDailyMotivation(): Motivation {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    return motivations[dayOfYear % motivations.length];
}

export { motivations };
