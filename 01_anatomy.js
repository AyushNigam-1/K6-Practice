import { sleep } from 'k6';

// --- 1. INIT STAGE ---
console.log('Init Stage: Setting up the environment. This runs once per VU.');

// The 'options' object configures the load test parameters
export const options = {
    vus: 2,           // Number of Virtual Users running concurrently
    duration: '3s',   // Total duration of the test
};

// --- 2. VU STAGE ---
export default function () {
    console.log(`VU Stage: Simulating an API request...`);

    // We will add actual HTTP calls to our backend in the next lesson.

    sleep(1); // Simulates user "think time" between requests
}