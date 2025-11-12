const { Trip } = require('../models')

class TripService {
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

  async getTripById(id) {
    return await Trip.findByPk(id)
  }
}

module.exports = TripService