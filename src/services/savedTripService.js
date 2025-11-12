const { Trip, SavedTrip } = require('../models')

class SavedTripService {
  async saveTrip(tripId, userId = null, notes = null) {
    return await SavedTrip.create({
      trip_id: tripId,
      user_id: userId,
      notes
    })
  }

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