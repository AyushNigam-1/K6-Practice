import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// --- INIT STAGE ---
export const options = {
    vus: 4,
    iterations: 8,
};

// Load the JSON file into a SharedArray. 
// The 'open' function is a k6 global that reads local files.
const usersData = new SharedArray('Test Users', function () {
    return JSON.parse(open('./users.json'));
});

// --- VU STAGE ---
export default function () {
    // 1. Generate a random index based on the length of the array
    const randomIndex = Math.floor(Math.random() * usersData.length);

    // 2. Grab the unique user payload
    const randomUser = usersData[randomIndex];

    console.log(`VU ${__VU} is logging in as: ${randomUser.username}`);

    // 3. Send the dynamic payload to the API
    const res = http.post('https://httpbin.test.k6.io/post', JSON.stringify(randomUser), {
        headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    sleep(1);
}