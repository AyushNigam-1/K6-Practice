import http from 'k6/http';
import { check, sleep } from 'k6';

// --- INIT STAGE ---
export const options = {
    // We are giving k6 a pool of 50 Virtual Users.
    vus: 50,

    // They will share exactly 200 total iterations. 
    // Once 200 are complete, the test stops, regardless of time.
    iterations: 200,

    // A safety mechanism. If the server locks up, the test will 
    // forcibly abort after 10 seconds instead of hanging forever.
    maxDuration: '10s',
};

// --- VU STAGE ---
export default function () {
    // Simulating an agent hitting an API
    const res = http.get('https://test-api.k6.io/public/crocodiles/1/');

    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    // A tiny sleep to prevent self-imposed CPU bottlenecking on your local machine
    sleep(0.1);
}