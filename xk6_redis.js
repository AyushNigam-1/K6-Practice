import redis from 'k6/x/redis';
import { check } from 'k6';

// 1. NEW API: Use a standard connection string
const redisClient = new redis.Client('redis://localhost:6379');

export const options = {
    vus: 10,
    duration: '5s',
};

// 2. NEW API: The default function must now be async!
export default async function () {
    const key = `agent_memory_${__VU}_${__ITER}`;
    const value = "LLM_Context_String_Data";

    // 3. NEW API: Await the Redis TCP commands
    await redisClient.set(key, value, 0);
    const readValue = await redisClient.get(key);

    check(readValue, {
        'write/read successful': (val) => val === value,
    });
}