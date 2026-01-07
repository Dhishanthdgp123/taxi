const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User.model');

const Driver = sequelize.define('Driver', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
        unique: true,
    },
    license_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    is_online: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    status: {
        type: DataTypes.ENUM('available', 'busy'),
        defaultValue: 'available',
    },
    wallet_balance: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00,
    },
}, {
    timestamps: true,
});

// Associations
User.hasOne(Driver, { foreignKey: 'user_id' });
Driver.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Driver;
