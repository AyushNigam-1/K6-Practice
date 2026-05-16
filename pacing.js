import http from 'k6/http';
import { check, sleep } from 'k6';

// --- INIT STAGE ---
export const options = {
    vus: 10,
    duration: '15s',
};

// A helper function to generate a random number between min and max
function randomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

// --- VU STAGE ---
export default function () {
    const start = new Date().getTime();

    // Simulating a user landing on your Next.js homepage
    const res = http.get('https://test-api.k6.io/public/crocodiles/');

    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    // Calculate how long the network request actually took
    const end = new Date().getTime();
    const reqDuration = end - start;

    // Dynamic Pacing: Simulate human "Think Time" between 1.5 and 4 seconds
    const thinkTime = randomFloat(1.5, 4.0);

    // console.log(`VU ${__VU} | Req took: ${reqDuration}ms | Sleeping for: ${thinkTime.toFixed(2)}s`);

    sleep(thinkTime);
}