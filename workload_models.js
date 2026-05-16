import http from 'k6/http';
import { check } from 'k6';

// --- INIT STAGE ---
export const options = {
    // We use the 'scenarios' object to unlock advanced execution engines
    scenarios: {
        open_model_test: {
            // 1. The Executor: Constant Arrival Rate
            executor: 'constant-arrival-rate',

            // 2. The Workload: We demand exactly 50 iterations...
            rate: 50,
            // ...every 1 second. (50 RPS)
            timeUnit: '1s',

            // 3. The Duration: Hold this exact rate for 10 seconds.
            duration: '10s',

            // 4. Resource Allocation: 
            // We start with 5 VUs ready to go.
            preAllocatedVUs: 5,
            // If the server slows down and those 5 get stuck waiting, 
            // k6 is allowed to spin up to 100 maximum VUs to maintain the 50 RPS.
            maxVUs: 100,
        },
    },
    thresholds: {
        // If the server locks up and k6 hits the 100 VU limit, it will start 
        // "dropping" iterations because it cannot maintain the rate. 
        // This threshold fails the pipeline if any iterations are dropped.
        dropped_iterations: ['count==0'],
    }
};

// --- VU STAGE ---
export default function () {
    // In an Arrival Rate executor, do NOT use sleep()! 
    // k6 is strictly managing the pacing for you via the 'rate' property.

    const res = http.get('https://test-api.k6.io/public/crocodiles/');

    check(res, {
        'status is 200': (r) => r.status === 200,
    });
}