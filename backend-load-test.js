
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter } from 'k6/metrics';

const BASE_URL = 'https://restaurant-pos.bonto.page';

// Custom metrics
const rateLimited = new Counter('rate_limited_requests');
const serverErrors = new Counter('server_error_requests');
const successfulRequests = new Counter('successful_requests');

export const options = {
    vus: 25,
    duration: '30s',

    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: ['p(95)<3000'],
        checks: ['rate>0.99'],
    },
};

export default function () {
    const response = http.get(`${BASE_URL}/api/v1/health`, {
        headers: {
            Accept: 'application/json',
        },
        timeout: '15s',
        tags: {
            endpoint: 'backend-health',
        },
    });

    if (response.status === 429) {
        rateLimited.add(1);
    }

    if (response.status >= 500) {
        serverErrors.add(1);
    }

    if (response.status === 200) {
        successfulRequests.add(1);
    }

    let validJSON = false;
    let databaseConnected = false;

    try {
        const body = JSON.parse(response.body);
        validJSON = body.success === true;
        databaseConnected = body.data?.database === 'connected';
    } catch {
        validJSON = false;
    }

    check(response, {
        'Status is 200': (r) => r.status === 200,
        'Valid JSON': () => validJSON,
        'Database connected': () => databaseConnected,
        'Not rate limited': (r) => r.status !== 429,
        'Response under 3 seconds': (r) =>
            r.timings.duration < 3000,
    });

    sleep(1);
}
