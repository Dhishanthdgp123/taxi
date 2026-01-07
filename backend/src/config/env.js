const dotenv = require('dotenv');
const path = require('path');

// Load .env file from the backend root directory
dotenv.config({ path: path.join(__dirname, '../../.env') });

module.exports = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 5000,
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_USER: process.env.DB_USER || 'postgres',
    DB_PASS: process.env.DB_PASS || 'postgres',
    DB_NAME: process.env.DB_NAME || 'taxi_app',
    DB_PORT: process.env.DB_PORT || 5432,
    REDIS_HOST: process.env.REDIS_HOST || 'localhost',
    REDIS_PORT: process.env.REDIS_PORT || 6379,
    JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret_key_change_this',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '30d',
};
