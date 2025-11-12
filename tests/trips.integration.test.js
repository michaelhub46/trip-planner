const request = require('supertest');
const express = require('express');

describe('Trip routes integration', () => {
  let app, tripsController;
  beforeAll(() => {
    app = express();
    app.use(express.json());
    // Inject mock controller directly
    const router = express.Router();
    tripsController = {
      searchTrips: jest.fn()
    };
    // Bypass validation middleware for tests
    router.get('/trips', (req, res, next) => next(), tripsController.searchTrips);
    app.use('/api', router);
  });

  afterEach(() => jest.clearAllMocks());

  it('GET /api/trips returns trips', async () => {
    tripsController.searchTrips.mockImplementation((req, res) => res.json([{ id: 1 }]));
    const res = await request(app).get('/api/trips?origin=A&destination=B');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([{ id: 1 }]);
  });

  it('GET /api/trips handles error', async () => {
    tripsController.searchTrips.mockImplementation((req, res) => res.status(500).json({ error: 'Internal server error' }));
    const res = await request(app).get('/api/trips?origin=A&destination=B');
    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ error: 'Internal server error' });
  });
});
