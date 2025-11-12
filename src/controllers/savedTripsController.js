
/**
 * Factory to create SavedTrips controller handlers.
 * @param {import('../services/tripService')} tripService - TripService instance
 * @param {import('../services/savedTripService')} savedTripService - SavedTripService instance
 * @returns {{ saveTrip: function(Request, Response): Promise<void>, getSavedTrips: function(Request, Response): Promise<void>, deleteSavedTrip: function(Request, Response): Promise<void> }}
 */
function createSavedTripsController(tripService, savedTripService) {
  return {
    /**
     * Save a trip by trip_id and notes.
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    saveTrip: async (req, res) => {
      try {
        const { trip_id, notes } = req.body;
        const trip = await tripService.getTripById(trip_id);
        if (!trip) {
          return res.status(404).json({ error: 'Trip not found' });
        }
        const savedTrip = await savedTripService.saveTrip(trip_id, null, notes);
        res.status(201).json(savedTrip);
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    },
    /**
     * Get all saved trips.
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    getSavedTrips: async (req, res) => {
      try {
        const trips = await savedTripService.getSavedTrips();
        res.json(trips);
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    },
    /**
     * Delete a saved trip by id.
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    deleteSavedTrip: async (req, res) => {
      try {
        const { id } = req.params;
        const deleted = await savedTripService.deleteSavedTrip(id);
        if (!deleted) {
          return res.status(404).json({ error: 'Saved trip not found' });
        }
        res.status(204).send();
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  };
}

const TripService = require('../services/tripService');
const SavedTripService = require('../services/savedTripService');
const defaultController = createSavedTripsController(new TripService(), new SavedTripService());
module.exports = {
  ...defaultController,
  createSavedTripsController
};