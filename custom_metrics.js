import http from 'k6/http';
import { sleep, check } from 'k6';
// 1. Import the specific metric classes you need
import { Counter, Trend, Rate } from 'k6/metrics';

// --- INIT STAGE ---
// 2. Instantiate metrics in the global scope so they are thread-safe across VUs
const inferenceTime = new Trend('ai_inference_duration', true); // 'true' means it's a time metric
const fallbackRate = new Rate('ai_fallback_rate');
const tokensGenerated = new Counter('ai_tokens_generated');

export const options = {
    vus: 5,
    duration: '10s',
    thresholds: {
        // We can apply strict SLA thresholds directly to our Custom Metrics!
        'ai_fallback_rate': ['rate < 0.05'], // Fallbacks must happen less than 5% of the time
        'ai_inference_duration': ['p(95) < 800'], // 95% of inference times must be < 800ms
    }
};

// --- VU STAGE ---
export default function () {
    // Simulating hitting your FastAPI AI wrapper
    const res = http.get('https://test-api.k6.io/public/crocodiles/1/');

    // Fake extracting data from your API response for demonstration
    // In reality, this would be: res.json('used_fallback_model')
    const usedFallback = Math.random() < 0.1; // 10% chance it used a fallback
    const simulatedTokens = Math.floor(Math.random() * 50) + 10;

    // 3. Populate the custom metrics based on the response payload
    fallbackRate.add(usedFallback);

    if (!usedFallback) {
        // Only track inference time and tokens if it actually hit the real model
        tokensGenerated.add(simulatedTokens);
        // Simulating tracking just the backend processing time, ignoring network lag
        inferenceTime.add(res.timings.waiting);
    }

    check(res, {
        'status is 200': (r) => r.status === 200,
    });

    sleep(1);
}