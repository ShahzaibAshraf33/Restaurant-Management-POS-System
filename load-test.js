
import http from 'k6/http';
import { check, sleep } from 'k6';

// export const options = {
//   vus: 10,
//   duration: '30s',
// };


export const options = {
    stages: [
        { duration: '30s', target: 25 },
        { duration: '30s', target: 50 },
        { duration: '30s', target: 100 },
        { duration: '30s', target: 0 },
    ],
};


export default function () {
    const response = http.get(
        'https://restaurant-management-pos-system.vercel.app/'
    );

    check(response, {
        'status is 200': (r) => r.status === 200,
        'response under 3 seconds': (r) => r.timings.duration < 3000,
    });

    sleep(1);
}
