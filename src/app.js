const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const rateLimit = require('express-rate-limit')
const cron = require('node-cron')
require('dotenv').config()

const { testConnection, sequelize } = require('./database/sequelize')
require('./models') // Initialize models and associations
const TripSyncService = require('./services/tripSyncService')
const routes = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(helmet())
app.use(cors())
app.use(compression())
app.use(express.json())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})
app.use(limiter)

app.use('/api', routes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

const startServer = async () => {
  try {
    await testConnection()
    await sequelize.sync({ alter: true })
    console.log('Database synchronized')
    
    // Setup cron job for trip sync
    if (process.env.ENABLE_CRON_SYNC === 'true') {
      const syncService = new TripSyncService()
      const cronSchedule = process.env.CRON_SCHEDULE || '0 */6 * * *' // Every 6 hours by default
      
      cron.schedule(cronSchedule, async () => {
        console.log('Running scheduled trip sync...')
        try {
          const result = await syncService.syncAllTrips()
          console.log('Sync result:', result.message)
        } catch (error) {
          console.error('Scheduled sync failed:', error.message)
        }
      }, {
        scheduled: true,
        timezone: 'UTC'
      })
      
      console.log(`Cron job scheduled: ${cronSchedule}`)
    }
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()