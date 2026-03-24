import redis from './redis';
import Event from '../models/Event';

const ACTIVE_EVENTS_CACHE_KEY = 'active_events';

// Fetches active events, caches them in Redis for fast access.
export async function getActiveEvents() {
    try {
        const cached = await redis.get(ACTIVE_EVENTS_CACHE_KEY).catch(() => null);
        if (cached) {
            return JSON.parse(cached);
        }

        const now = new Date();
        const activeEvents = await Event.find({
            isActive: true,
            startTime: { $lte: now },
            endTime: { $gte: now }
        });

        const plainEvents = activeEvents.map(e => ({...e}));

        // Cache for 1 minute to prevent processing overloading
        await redis.set(ACTIVE_EVENTS_CACHE_KEY, JSON.stringify(plainEvents), 'EX', 60).catch(() => null);
        
        return plainEvents;
    } catch (error) {
        console.error("Failed to fetch active events:", error);
        return [];
    }
}


// Intercepts and calculates the final XP applying the best multiplier
export async function calculateXpWithEvents(action, baseXp, payload = {}) {
    const activeEvents = await getActiveEvents();
    
    if (!activeEvents || activeEvents.length === 0) {
        return { finalXp: baseXp, appliedMultiplier: 1, appliedEvent: null };
    }

    let validEvents = [];
    
    for (const event of activeEvents) {
        const cond = event.conditions;
        
        if (cond.type === 'GLOBAL') {
            validEvents.push(event);
        } else if (cond.type === 'HASHTAG' && payload.text) {
            const lowerText = payload.text.toLowerCase();
            const hasAllTags = cond.requiredHashtags.every(tag => lowerText.includes(tag.toLowerCase()));
            const totalEngagement = (payload.likes || 0) + (payload.replies || 0) + (payload.retweets || 0);
            
            if (hasAllTags && totalEngagement >= (cond.minEngagement || 0)) {
                validEvents.push(event);
            }
        } else if (cond.type === 'ENGAGEMENT') {
            const totalEngagement = (payload.likes || 0) + (payload.replies || 0) + (payload.retweets || 0);
            if (totalEngagement >= (cond.minEngagement || 0)) {
                validEvents.push(event);
            }
        }
    }

    if (validEvents.length === 0) {
        return { finalXp: baseXp, appliedMultiplier: 1, appliedEvent: null };
    }

    // Best Multiplier (prevent stacking, take max)
    const bestEvent = validEvents.reduce((prev, current) => (prev.multiplier > current.multiplier) ? prev : current);
    
    return {
        finalXp: Math.floor(baseXp * bestEvent.multiplier),
        appliedMultiplier: bestEvent.multiplier,
        appliedEvent: bestEvent.name
    };
}
