const { DataTypes, Model } = require('sequelize')
const { sequelize } = require('../database/sequelize')

class Trip extends Model {
  static fromApiResponse(apiData) {
    return {
      id: apiData.id,
      origin: apiData.origin,
      destination: apiData.destination,
      cost: apiData.cost,
      duration: apiData.duration,
      type: apiData.type,
      display_name: apiData.display_name
    }
  }
}

Trip.init({
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    allowNull: false
  },
  origin: {
    type: DataTypes.STRING(3),
    allowNull: false,
    validate: {
      len: [3, 3],
      isAlpha: true
    }
  },
  destination: {
    type: DataTypes.STRING(3),
    allowNull: false,
    validate: {
      len: [3, 3],
      isAlpha: true
    }
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0
    }
  },
  type: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  display_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'Trip',
  tableName: 'trips',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['origin', 'destination'] },
    { fields: ['cost'] },
    { fields: ['duration'] },
    { fields: ['type'] }
  ]
})

module.exports = Trip