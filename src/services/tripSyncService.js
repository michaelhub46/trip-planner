const axios = require('axios')
const { Trip } = require('../models')

class TripSyncService {
  constructor() {
    this.apiUrl = process.env.THIRD_PARTY_API_URL || 'https://z0qw1e7jpd.execute-api.eu-west-1.amazonaws.com/default/trips'
    this.apiKey = process.env.THIRD_PARTY_API_KEY
    this.isRunning = false
    
    // Supported airports from the requirements
    this.supportedAirports = [
      "ATL", "PEK", "LAX", "DXB", "HND", "ORD", "LHR", "PVG", "CDG", "DFW",
      "AMS", "FRA", "IST", "CAN", "JFK", "SIN", "DEN", "ICN", "BKK", "SFO",
      "LAS", "CLT", "MIA", "KUL", "SEA", "MUC", "EWR", "MAD", "HKG", "MCO",
      "PHX", "IAH", "SYD", "MEL", "GRU", "YYZ", "LGW", "BCN", "MAN", "BOM",
      "DEL", "ZRH", "SVO", "DME", "JNB", "ARN", "OSL", "CPH", "HEL", "VIE"
    ]
  }

  /**
   * Sync trips for all airport combinations
   */
  async syncAllTrips() {
    if (this.isRunning) {
      console.log('Sync already in progress, skipping...')
      return { success: false, message: 'Sync already in progress' }
    }

    console.log('Starting full trip sync...')
    this.isRunning = true
    const startTime = Date.now()
    let totalTrips = 0
    let errorCount = 0

    try {
      const combinations = this.generateAirportCombinations()
      console.log(`Processing ${combinations.length} airport combinations`)

      const batchSize = 10
      for (let i = 0; i < combinations.length; i += batchSize) {
        const batch = combinations.slice(i, i + batchSize)
        
        const batchPromises = batch.map(async ({ origin, destination }) => {
          try {
            const trips = await this.fetchTripsForRoute(origin, destination)
            await this.saveTrips(trips)
            return trips.length
          } catch (error) {
            console.error(`Error syncing ${origin} -> ${destination}:`, error.message)
            errorCount++
            return 0
          }
        })

        const batchResults = await Promise.all(batchPromises)
        totalTrips += batchResults.reduce((sum, count) => sum + count, 0)
        
        // Small delay between batches
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        console.log(`Processed batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(combinations.length / batchSize)}`)
      }

      const duration = (Date.now() - startTime) / 1000
      console.log(`Trip sync completed: ${totalTrips} trips processed in ${duration}s`)
      
      this.isRunning = false
      
      return {
        success: true,
        totalTrips,
        errorCount,
        duration,
        message: `Sync completed: ${totalTrips} trips processed in ${duration}s`
      }

    } catch (error) {
      console.error('Full sync failed:', error.message)
      this.isRunning = false
      
      return {
        success: false,
        error: error.message,
        message: 'Sync failed'
      }
    }
  }

  /**
   * Generate all possible airport combinations
   */
  generateAirportCombinations() {
    const combinations = []
    for (const origin of this.supportedAirports) {
      for (const destination of this.supportedAirports) {
        if (origin !== destination) {
          combinations.push({ origin, destination })
        }
      }
    }
    return combinations
  }

  /**
   * Fetch trips for a specific route
   */
  async fetchTripsForRoute(origin, destination) {
    try {
      if (!this.apiKey) {
        throw new Error('API key not configured')
      }

      const response = await axios.get(this.apiUrl, {
        headers: {
          'x-api-key': this.apiKey
        },
        params: {
          origin,
          destination
        },
        timeout: 10000 // 10 second timeout
      })

      if (!Array.isArray(response.data)) {
        console.warn(`Unexpected response format for ${origin} -> ${destination}`)
        return []
      }

      return response.data.map(tripData => Trip.fromApiResponse(tripData))
    } catch (error) {
      if (error.response?.status === 404) {
        // No trips found for this route
        return []
      }
      throw error
    }
  }

  /**
   * Save trips to database with upsert logic
   */
  async saveTrips(trips) {
    if (trips.length === 0) return 0

    try {
      for (const tripData of trips) {
        await Trip.upsert(tripData, {
          conflictFields: ['id']
        })
      }
      
      return trips.length
    } catch (error) {
      throw error
    }
  }

  /**
   * Get sync status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      hasApiKey: !!this.apiKey,
      supportedAirportsCount: this.supportedAirports.length,
      apiUrl: this.apiUrl
    }
  }
}

module.exports = TripSyncService