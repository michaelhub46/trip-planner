
/**
 * Factory to create Trip controller handlers.
 * @param {import('../services/tripService')} tripService - TripService instance
 * @returns {{ searchTrips: function(Request, Response): Promise<void> }}
 */
function createTripsController(tripService) {
  return {
    /**
     * Search for trips by origin and destination.
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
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