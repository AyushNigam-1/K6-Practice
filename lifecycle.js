import http from 'k6/http';
import { sleep, check } from 'k6';

// --- 1. INIT STAGE ---
export const options = {
    vus: 3,
    iterations: 6, // 3 VUs sharing 6 total iterations
};
console.log('[INIT] Loading script and defining options...');

// --- 2. SETUP STAGE ---
export function setup() {
    console.log('[SETUP] Running exactly once. Authenticating and generating token...');

    // Simulating an Auth request to get a token
    const authRes = http.post('https://httpbin.test.k6.io/post', JSON.stringify({
        username: 'test_admin',
        password: 'super_secret_password'
    }), { headers: { 'Content-Type': 'application/json' } });

    // In a real app, you'd extract the token: authRes.json('access_token')
    const fakeToken = 'eyJhbGciOiJIUzI1NiIsInR...';

    // Whatever is returned here is passed to default() and teardown()
    return { token: fakeToken, userId: 999 };
}

// --- 3. VU STAGE (DEFAULT) ---
// The 'data' argument contains whatever setup() returned
export default function (data) {
    // console.log(`[VU] Sending request with token: ${data.token}`);

    const res = http.get('https://httpbin.test.k6.io/bearer', {
        headers: {
            'Authorization': `Bearer ${data.token}`
        }
    });

    check(res, {
        'is status 200': (r) => r.status === 200,
    });

    sleep(1);
}

// --- 4. TEARDOWN STAGE ---
export function teardown(data) {
    console.log(`[TEARDOWN] Running exactly once. Cleaning up user ID: ${data.userId}...`);
    // Here you would typically send a DELETE request to your FastAPI backend
    // to remove any test records created during setup() or default()
}