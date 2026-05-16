import http from 'k6/http';
import { sleep } from 'k6';

// --- INIT STAGE ---
export const options = {
    vus: 5,            // 5 concurrent users
    duration: '10s',   // Run for 10 seconds to gather a solid data sample
};

// --- VU STAGE ---
export default function () {
    // We'll hit a public endpoint that usually has a bit of natural variance
    http.get('https://test-api.k6.io/public/crocodiles/');

    // A short sleep so we generate a high volume of requests quickly
    sleep(0.5);
}