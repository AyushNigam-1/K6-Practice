import http from 'k6/http';
import { sleep } from 'k6';

// 1. We replace 'vus' and 'duration' with a 'stages' array.
export const options = {
    stages: [
        // Stage 1: Ramp-up. 
        // Go from 0 to 20 VUs smoothly over 10 seconds.
        { duration: '10s', target: 20 },

        // Stage 2: Hold. 
        // Stay at exactly 20 VUs for 30 seconds (Normal Load).
        { duration: '30s', target: 20 },

        // Stage 3: Ramp-down. 
        // Cool down gracefully to 0 VUs over 10 seconds.
        { duration: '10s', target: 0 },
    ],
};

export default function () {
    const url = 'https://test.k6.io/public/crocodiles/';
    http.get(url);
    sleep(1);
}