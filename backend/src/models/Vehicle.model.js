const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Driver = require('./Driver.model');

const Vehicle = sequelize.define('Vehicle', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    driver_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Driver,
            key: 'id',
        },
    },
    make: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    model: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    color: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    plate_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    type: {
        type: DataTypes.ENUM('sedan', 'suv', 'auto', 'bike'),
        defaultValue: 'sedan',
    },
}, {
    timestamps: true,
});

// Associations
Driver.hasMany(Vehicle, { foreignKey: 'driver_id' });
Vehicle.belongsTo(Driver, { foreignKey: 'driver_id' });

module.exports = Vehicle;
