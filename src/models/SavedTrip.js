const { DataTypes, Model } = require('sequelize')
const { sequelize } = require('../database/sequelize')

class SavedTrip extends Model {}

SavedTrip.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  trip_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'trips',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  user_id: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: [0, 500]
    }
  }
}, {
  sequelize,
  modelName: 'SavedTrip',
  tableName: 'saved_trips',
  timestamps: true,
  createdAt: 'saved_at',
  updatedAt: false,
  indexes: [
    { fields: ['user_id'] },
    { fields: ['trip_id'] }
  ]
})

module.exports = SavedTrip