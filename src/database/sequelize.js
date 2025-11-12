const { Sequelize } = require('sequelize')
require('dotenv').config()

const sequelize = new Sequelize(process.env.DATABASE_URL || {
  database: process.env.POSTGRES_DB || 'trip_planner',
  username: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'password',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 20,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
})

const testConnection = async () => {
  try {
    await sequelize.authenticate()
    console.log('Database connected successfully')
    return true
  } catch (error) {
    console.error('Database connection error:', error.message)
    return false
  }
}

module.exports = {
  sequelize,
  testConnection
}