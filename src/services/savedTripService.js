
const { Trip, SavedTrip } = require('../models')


/**
 * Service for SavedTrip operations.
 */
class SavedTripService {
  /**
   * Save a trip by tripId, userId, and notes.
   * @param {string} tripId - Trip UUID
   * @param {string|null} [userId=null] - User UUID
   * @param {string|null} [notes=null] - Notes
   * @returns {Promise<Object>} SavedTrip
   */
  async saveTrip(tripId, userId = null, notes = null) {
    return await SavedTrip.create({
      trip_id: tripId,
      user_id: userId,
      notes
    })
  }

  /**
   * Get all saved trips, optionally filtered by userId.
   * @param {string|null} [userId=null] - User UUID
   * @returns {Promise<Array>} List of saved trips
   */
  async getSavedTrips(userId = null) {
    const whereClause = userId ? { user_id: userId } : {}
    return await SavedTrip.findAll({
      where: whereClause,
      include: [
        {
          model: Trip,
          as: 'trip'
        }
      ],
      order: [['saved_at', 'DESC']]
    })
  }

  /**
   * Delete a saved trip by id and optional userId.
   * @param {string} savedTripId - SavedTrip UUID
   * @param {string|null} [userId=null] - User UUID
   * @returns {Promise<boolean>} True if deleted
   */
  async deleteSavedTrip(savedTripId, userId = null) {
    const whereClause = { id: savedTripId }
    if (userId) {
      whereClause.user_id = userId
    }
    const result = await SavedTrip.destroy({
      where: whereClause
    })
    return result > 0
  }
}

module.exports = SavedTripService