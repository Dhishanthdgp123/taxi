const { Sequelize } = require('sequelize');
const env = require('./env');
const logger = require('../utils/logger');

const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASS, {
    host: env.DB_HOST,
    dialect: 'postgres',
    port: env.DB_PORT,
    logging: (msg) => false, // Set to true or create a logger wrapper if needed
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL Connected Successfully.');
    } catch (error) {
        console.error('PostgreSQL Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };
