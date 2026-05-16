import http from 'k6/http';
import { check, sleep } from 'k6';

// --- INIT STAGE ---
export const options = {
    stages: [
        { duration: '10s', target: 10 },  // Gentle warm-up
        { duration: '5s', target: 100 },  // Sudden spike!
        { duration: '15s', target: 100 }, // Hold the spike
        { duration: '10s', target: 0 },   // Cool down
    ],
};

// --- VU STAGE ---
export default function () {
    // We'll hit the k6 test API, but pretend this is your local FastAPI server
    const res = http.get('https://test-api.k6.io/public/crocodiles/1/');

    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    // Small sleep to ensure we generate enough data points to look good on a graph
    sleep(Math.random() * 0.5 + 0.5);
}