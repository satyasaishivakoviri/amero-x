import fs from 'fs';
import path from 'path';

const EVENT_FILE = path.join(process.cwd(), 'data', 'events.json');

const getEvents = () => {
  if (!fs.existsSync(EVENT_FILE)) {
    if (!fs.existsSync(path.dirname(EVENT_FILE))) {
      fs.mkdirSync(path.dirname(EVENT_FILE), { recursive: true });
    }
    fs.writeFileSync(EVENT_FILE, JSON.stringify([]));
    return [];
  }
  try {
    const data = fs.readFileSync(EVENT_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading events file, returning empty array:", error);
    return [];
  }
};

const saveEvents = (events) => {
  fs.writeFileSync(EVENT_FILE, JSON.stringify(events, null, 2));
};

const Event = {
  find: async (filter = {}) => {
    let events = getEvents();
    if (Object.keys(filter).length === 0) return events;

    return events.filter(event => {
      return Object.keys(filter).every(key => {
        const val = filter[key];
        if (typeof val === 'object' && val !== null) {
          if (val.$lte) return new Date(event[key]) <= new Date(val.$lte);
          if (val.$gte) return new Date(event[key]) >= new Date(val.$gte);
        }
        return event[key] === val;
      });
    });
  },
  
  create: async (eventData) => {
    const events = getEvents();
    const newEvent = {
        _id: Date.now().toString(),
        ...eventData,
        createdAt: new Date().toISOString()
    };
    events.push(newEvent);
    saveEvents(events);
    return newEvent;
  },

  sort: function(events, sortObj) {
      if (sortObj.createdAt === -1) {
          return events.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      return events;
  }
};

export default Event;

