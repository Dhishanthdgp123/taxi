const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Ride = require('./Ride.model');
const User = require('./User.model');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    ride_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Ride,
            key: 'id',
        },
    },
    user_id: { // Payer (usually passenger)
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    method: {
        type: DataTypes.ENUM('cash', 'card', 'wallet'),
        defaultValue: 'cash',
    },
    status: {
        type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
        defaultValue: 'pending',
    },
    transaction_id: {
        type: DataTypes.STRING,
        allowNull: true, // For external gateway IDs
    },
}, {
    timestamps: true,
    indexes: [
        {
            name: 'payments_ride_id',
            fields: ['ride_id'],
        },
        {
            name: 'payments_user_id',
            fields: ['user_id'],
        },
        {
            name: 'payments_status',
            fields: ['status'],
        },
    ],
});

// Associations
Ride.hasOne(Payment, { foreignKey: 'ride_id' });
Payment.belongsTo(Ride, { foreignKey: 'ride_id' });

User.hasMany(Payment, { foreignKey: 'user_id' });
Payment.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Payment;
