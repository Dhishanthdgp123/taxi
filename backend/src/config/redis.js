const Redis = require('ioredis');
const env = require('./env');

const redis = new Redis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
    },
});

redis.on('connect', () => {
    console.log('Redis Connected Successfully.');
});

redis.on('error', (err) => {
    console.error('Redis Connection Error:', err);
});

module.exports = redis;
