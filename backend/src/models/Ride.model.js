const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User.model');
const Driver = require('./Driver.model');

const Ride = sequelize.define('Ride', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    passenger_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    driver_id: {
        type: DataTypes.UUID,
        allowNull: true, // Initially null until accepted
        references: {
            model: Driver,
            key: 'id',
        },
    },
    pickup_address: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    pickup_lat: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    pickup_lng: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    drop_address: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    drop_lat: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    drop_lng: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('SEARCHING', 'ACCEPTED', 'STARTED', 'COMPLETED', 'CANCELLED'),
        defaultValue: 'SEARCHING',
    },
    fare: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    distance: {
        type: DataTypes.FLOAT, // in km
        allowNull: true,
    },
    otp: {
        type: DataTypes.STRING(4),
        allowNull: true,
    },
    started_at: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
    },
}, {
    timestamps: true,
    underscored: true,
    indexes: [
        {
            name: 'rides_passenger_id',
            fields: ['passenger_id'],
        },
        {
            name: 'rides_driver_id',
            fields: ['driver_id'],
        },
        {
            name: 'rides_status',
            fields: ['status'], // Critical for finding SEARCHING rides
        },
        {
            name: 'rides_created_at',
            fields: ['created_at'],
        },
    ],
});

// Associations
User.hasMany(Ride, { foreignKey: 'passenger_id', as: 'ridesAsPassenger' });
Ride.belongsTo(User, { foreignKey: 'passenger_id', as: 'passenger' });

Driver.hasMany(Ride, { foreignKey: 'driver_id', as: 'ridesAsDriver' });
Ride.belongsTo(Driver, { foreignKey: 'driver_id', as: 'driver' });

module.exports = Ride;
