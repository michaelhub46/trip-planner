
function createSavedTripsController(tripService, savedTripService) {
  return {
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
    getSavedTrips: async (req, res) => {
      try {
        const trips = await savedTripService.getSavedTrips();
        res.json(trips);
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    },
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