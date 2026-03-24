import Redis from 'ioredis';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

const redis = new Redis(REDIS_URL, {
    maxRetriesPerRequest: 1,
    retryStrategy: (times) => null // Stop retrying immediately for demo
});

redis.on("error", (err) => {
    console.warn("[Redis] Failed to connect. Running without caching. Demo mode active.");
});

// Simple wrapper to prevent crashes if used while disconnected
const safeRedis = {
    get: async (...args) => redis.status === 'ready' ? redis.get(...args) : null,
    set: async (...args) => redis.status === 'ready' ? redis.set(...args) : null,
    del: async (...args) => redis.status === 'ready' ? redis.del(...args) : null,
    on: (...args) => redis.on(...args),
    status: redis.status
};

export default safeRedis;

