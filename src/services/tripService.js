
const { Trip } = require('../models')


/**
 * Service for Trip operations.
 */
class TripService {
  /**
   * Search for trips by origin and destination.
   * @param {string} origin - 3-letter origin code
   * @param {string} destination - 3-letter destination code
   * @param {string} [sortBy='fastest'] - Sort by 'fastest' or 'cheapest'
   * @returns {Promise<Array>} List of trips
   */
  async searchTrips(origin, destination, sortBy = 'fastest') {
    const order = sortBy === 'cheapest' ? [['cost', 'ASC']] : [['duration', 'ASC']]
    const trips = await Trip.findAll({
      where: {
        origin,
        destination
      },
      order
    })
    return trips
  }

  /**
   * Get a trip by its UUID.
   * @param {string} id - Trip UUID
   * @returns {Promise<Object|null>} Trip or null
   */
  async getTripById(id) {
    return await Trip.findByPk(id)
  }
}

module.exports = TripService