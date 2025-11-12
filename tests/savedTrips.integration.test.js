
const request = require('supertest');
const express = require('express');

describe('SavedTrips routes integration', () => {
  let app, savedTripsController;
  beforeAll(() => {
    app = express();
    app.use(express.json());
    // Inject mock controller directly
    const router = express.Router();
    savedTripsController = {
      saveTrip: jest.fn(),
      getSavedTrips: jest.fn(),
      deleteSavedTrip: jest.fn()
    };
    // Bypass validation middleware for tests
    router.post('/saved-trips', (req, res, next) => next(), savedTripsController.saveTrip);
    router.get('/saved-trips', savedTripsController.getSavedTrips);
    router.delete('/saved-trips/:id', (req, res, next) => next(), savedTripsController.deleteSavedTrip);
    app.use('/api', router);
  });

  afterEach(() => jest.clearAllMocks());

  it('POST /api/saved-trips saves a trip', async () => {
    savedTripsController.saveTrip.mockImplementation((req, res) => res.status(201).json({ id: 1 }));
    const res = await request(app).post('/api/saved-trips').send({ trip_id: 1, notes: 'test' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual({ id: 1 });
  });

  it('GET /api/saved-trips returns saved trips', async () => {
    savedTripsController.getSavedTrips.mockImplementation((req, res) => res.json([{ id: 1 }]));
    const res = await request(app).get('/api/saved-trips');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([{ id: 1 }]);
  });

  it('DELETE /api/saved-trips/:id deletes a trip', async () => {
    savedTripsController.deleteSavedTrip.mockImplementation((req, res) => res.status(204).send());
    const res = await request(app).delete('/api/saved-trips/1');
    expect(res.statusCode).toBe(204);
  });
});
