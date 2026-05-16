import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 3,
    duration: '5s',
};

export default function () {
    const url = 'https://test-api.k6.io/public/crocodiles/1/';
    const res = http.get(url);

    // Validate the response
    const success = check(res, {
        'status is 200': (r) => r.status === 200,
        'is expected crocodile': (r) => r.json('name') === 'Bert',
        'response time < 500ms': (r) => r.timings.duration < 500,
    });

    // If you need to debug a failing request under load:
    if (!success) {
        console.log(`Request failed! Status: ${res.status}`);
    }

    sleep(1);
}