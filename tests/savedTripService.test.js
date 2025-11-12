const SavedTripService = require('../src/services/savedTripService');

jest.mock('../src/models', () => ({
  Trip: {},
  SavedTrip: {
    create: jest.fn(),
    findAll: jest.fn(),
    destroy: jest.fn()
  }
}));

const { SavedTrip, Trip } = require('../src/models');

describe('SavedTripService', () => {
  let service;
  beforeEach(() => {
    service = new SavedTripService();
    jest.clearAllMocks();
  });

  describe('saveTrip', () => {
    it('should call SavedTrip.create with correct params', async () => {
      SavedTrip.create.mockResolvedValue('saved');
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      const result = await service.saveTrip(uuid, null, 'note');
      expect(SavedTrip.create).toHaveBeenCalledWith({ trip_id: uuid, user_id: null, notes: 'note' });
      expect(result).toBe('saved');
    });
  });

  describe('getSavedTrips', () => {
    it('should call SavedTrip.findAll with userId', async () => {
      SavedTrip.findAll.mockResolvedValue(['trip']);
      const userId = 'user-uuid-1234';
      const result = await service.getSavedTrips(userId);
      expect(SavedTrip.findAll).toHaveBeenCalledWith({
        where: { user_id: userId },
        include: [ { model: Trip, as: 'trip' } ],
        order: [['saved_at', 'DESC']]
      });
      expect(result).toEqual(['trip']);
    });
    it('should call SavedTrip.findAll without userId', async () => {
      SavedTrip.findAll.mockResolvedValue(['trip']);
      const result = await service.getSavedTrips();
      expect(SavedTrip.findAll).toHaveBeenCalledWith({
        where: {},
        include: [ { model: Trip, as: 'trip' } ],
        order: [['saved_at', 'DESC']]
      });
      expect(result).toEqual(['trip']);
    });
  });

  describe('deleteSavedTrip', () => {
    it('should call SavedTrip.destroy and return true if deleted', async () => {
      SavedTrip.destroy.mockResolvedValue(1);
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      const userId = 'user-uuid-1234';
      const result = await service.deleteSavedTrip(uuid, userId);
      expect(SavedTrip.destroy).toHaveBeenCalledWith({ where: { id: uuid, user_id: userId } });
      expect(result).toBe(true);
    });
    it('should call SavedTrip.destroy and return false if not deleted', async () => {
      SavedTrip.destroy.mockResolvedValue(0);
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      const result = await service.deleteSavedTrip(uuid);
      expect(SavedTrip.destroy).toHaveBeenCalledWith({ where: { id: uuid } });
      expect(result).toBe(false);
    });
  });
});
