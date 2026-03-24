import Event from '../../../models/Event';
import redis from '../../../lib/redis';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const { name, description, startTime, endTime, multiplier, conditions } = req.body;
            
            const newEvent = await Event.create({
                name,
                description,
                startTime,
                endTime,
                multiplier,
                conditions,
                isActive: true
            });

            // Invalidate cache since a new event was created
            await redis.del('active_events').catch(() => null);

            return res.status(201).json({ success: true, event: newEvent });
        } catch (error) {
            console.error("Error creating event:", error);
            return res.status(500).json({ success: false, error: 'Internal Server Error' });
        }
    } else if (req.method === 'GET') {
        try {
            let events = await Event.find();
            events = Event.sort(events, { createdAt: -1 });
            return res.status(200).json({ success: true, events });
        } catch (error) {
            console.error("Error fetching events:", error);
            return res.status(500).json({ success: false, error: 'Internal Server Error' });
        }
    } else {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }
}

