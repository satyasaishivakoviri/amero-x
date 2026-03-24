import { getActiveEvents } from '../../../lib/eventEngine';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    try {
        const activeEvents = await getActiveEvents();
        return res.status(200).json({ success: true, events: activeEvents });
    } catch (error) {
        console.error("Error fetching active events:", error);
        return res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
}
