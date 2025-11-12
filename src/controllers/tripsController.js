
function createTripsController(tripService) {
  return {
    searchTrips: async (req, res) => {
      try {
        const { origin, destination, sort_by = 'fastest' } = req.query;
        const trips = await tripService.searchTrips(origin, destination, sort_by);
        res.json(trips);
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  };
}

const TripService = require('../services/tripService');
const defaultController = createTripsController(new TripService());
module.exports = {
  ...defaultController,
  createTripsController
};