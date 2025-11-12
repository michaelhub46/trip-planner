
const { createSavedTripsController } = require('../src/controllers/savedTripsController');

describe('savedTripsController', () => {
  let req, res, tripServiceInstance, savedTripServiceInstance, savedTripsController;

  beforeEach(() => {
    tripServiceInstance = {
      getTripById: jest.fn()
    };
    savedTripServiceInstance = {
      saveTrip: jest.fn(),
      getSavedTrips: jest.fn(),
      deleteSavedTrip: jest.fn()
    };
    savedTripsController = createSavedTripsController(tripServiceInstance, savedTripServiceInstance);
    req = { body: {}, params: {} };
    res = { json: jest.fn(), status: jest.fn(() => res), send: jest.fn() };
  });

  describe('saveTrip', () => {
    it('should save trip if found', async () => {
      req.body = { trip_id: "3c90af1b-a2e6-4f81-9206-fae180a3714f", notes: 'note' };
      tripServiceInstance.getTripById.mockResolvedValue({ id: 1 });
      savedTripServiceInstance.saveTrip.mockResolvedValue({ id: 2 });
      await savedTripsController.saveTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: 2 });
    });
    it('should return 404 if trip not found', async () => {
      req.body = { trip_id: "3c90af1b-a2e6-4f81-9206-fae180a3714f" };
      tripServiceInstance.getTripById.mockResolvedValue(null);
      await savedTripsController.saveTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Trip not found' });
    });
    it('should handle errors and return 500', async () => {
      req.body = { trip_id: "3c90af1b-a2e6-4f81-9206-fae180a3714f" };
      tripServiceInstance.getTripById.mockRejectedValue(new Error('fail'));
      await savedTripsController.saveTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
    });
  });

  describe('getSavedTrips', () => {
    it('should return saved trips', async () => {
      savedTripServiceInstance.getSavedTrips.mockResolvedValue([{ id: 1 }]);
      await savedTripsController.getSavedTrips(req, res);
      expect(res.json).toHaveBeenCalledWith([{ id: 1 }]);
    });
    it('should handle errors and return 500', async () => {
      savedTripServiceInstance.getSavedTrips.mockRejectedValue(new Error('fail'));
      await savedTripsController.getSavedTrips(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
    });
  });

  describe('deleteSavedTrip', () => {
    it('should delete and return 204 if found', async () => {
      req.params = { id: 1 };
      savedTripServiceInstance.deleteSavedTrip.mockResolvedValue(true);
      await savedTripsController.deleteSavedTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });
    it('should return 404 if not found', async () => {
      req.params = { id: 1 };
      savedTripServiceInstance.deleteSavedTrip.mockResolvedValue(false);
      await savedTripsController.deleteSavedTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Saved trip not found' });
    });
    it('should handle errors and return 500', async () => {
      req.params = { id: 1 };
      savedTripServiceInstance.deleteSavedTrip.mockRejectedValue(new Error('fail'));
      await savedTripsController.deleteSavedTrip(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
    });
  });
});
