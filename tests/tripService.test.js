const TripService = require('../src/services/tripService');

jest.mock('../src/models', () => ({
  Trip: {
    findAll: jest.fn(),
    findByPk: jest.fn()
  }
}));

const { Trip } = require('../src/models');

describe('TripService', () => {
  let service;
  beforeEach(() => {
    service = new TripService();
    jest.clearAllMocks();
  });

  describe('searchTrips', () => {
    it('should call Trip.findAll with correct params for fastest', async () => {
      Trip.findAll.mockResolvedValue(['trip1']);
      const result = await service.searchTrips('PEK', 'ATL');
      expect(Trip.findAll).toHaveBeenCalledWith({
        where: { origin: 'PEK', destination: 'ATL' },
        order: [['duration', 'ASC']]
      });
      expect(result).toEqual(['trip1']);
    });
    it('should call Trip.findAll with correct params for cheapest', async () => {
      Trip.findAll.mockResolvedValue(['trip2']);
      const result = await service.searchTrips('ATL', 'PEK', 'cheapest');
      expect(Trip.findAll).toHaveBeenCalledWith({
        where: { origin: 'ATL', destination: 'PEK' },
        order: [['cost', 'ASC']]
      });
      expect(result).toEqual(['trip2']);
    });
  });

  describe('getTripById', () => {
    it('should call Trip.findByPk and return result', async () => {
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      Trip.findByPk.mockResolvedValue('trip3');
      const result = await service.getTripById(uuid);
      expect(Trip.findByPk).toHaveBeenCalledWith(uuid);
      expect(result).toBe('trip3');
    });
  });
});
