import http from 'k6/http';
import { sleep } from 'k6';

// Run 1 user for 1 iteration so we can read the console logs cleanly
export const options = {
    vus: 1,
    iterations: 1,
};

export default function () {
    console.log('--- Starting Request Cycle ---');

    // 1. A Simple GET Request
    const getRes = http.get('https://test-api.k6.io/public/crocodiles/1/');
    console.log(`GET status: ${getRes.status}`);
    // We can parse the JSON response body!
    const crocName = getRes.json('name');
    console.log(`Crocodile Name fetched: ${crocName}`);

    sleep(1);

    // 2. A POST Request with a JSON Payload
    const url = 'https://httpbin.test.k6.io/post';
    const payload = JSON.stringify({
        user: 'Ayush',
        role: 'Full-Stack Developer',
        action: 'learning_k6'
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const postRes = http.post(url, payload, params);
    console.log(`POST status: ${postRes.body} `);

    sleep(1);
}