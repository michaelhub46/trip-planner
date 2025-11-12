jest.mock('../src/services/tripService');

const { createTripsController } = require('../src/controllers/tripsController');

describe('tripsController', () => {
  let req, res, tripServiceInstance, tripsController;

  beforeEach(() => {
    tripServiceInstance = {
      searchTrips: jest.fn()
    };
      tripsController = createTripsController(tripServiceInstance);
    req = { query: { origin: 'PEK', destination: 'ATL', sort_by: 'fastest' } };
    res = { json: jest.fn(), status: jest.fn(() => res) };
  });

  it('should return trips on success', async () => {
    const trips = [{ id: 1 }];
    tripServiceInstance.searchTrips.mockResolvedValue(trips);
    await tripsController.searchTrips(req, res);
    expect(tripServiceInstance.searchTrips).toHaveBeenCalledWith('PEK', 'ATL', 'fastest');
    expect(res.json).toHaveBeenCalledWith(trips);
  });

  it('should handle errors and return 500', async () => {
    tripServiceInstance.searchTrips.mockRejectedValue(new Error('fail'));
    await tripsController.searchTrips(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
  });
});
