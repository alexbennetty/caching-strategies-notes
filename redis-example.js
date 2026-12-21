const cached = await redis.get(key);
if (cached) return JSON.parse(cached);
const data = await db.find(key);
await redis.set(key, JSON.stringify(data), "EX", 60);
