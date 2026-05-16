import http from 'k6/http';
import { check, sleep } from 'k6';

// --- INIT STAGE ---
export const options = {
    vus: 5,
    duration: '10s',

    // This is your SLA contract.
    thresholds: {
        // 1. Error Rate: The rate of failed requests must be strictly less than 1%
        'http_req_failed': ['rate<0.01'],

        // 2. Latency: Compound threshold for the overall HTTP duration
        // 90% under 200ms, 95% under 300ms, and the absolute max under 1 second
        'http_req_duration': ['p(90)<200', 'p(95)<300', 'max<1000'],

        // 3. Validation: Our custom 'checks' must succeed 100% of the time
        'checks': ['rate==1.0'],
    },
};

// --- VU STAGE ---
export default function () {
    // Hitting the test API
    const res = http.get('https://test-api.k6.io/public/crocodiles/1/');

    // A standard check to ensure we get a 200 OK
    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    // Small dynamic think time
    sleep(Math.random() * 0.5 + 0.5);
}