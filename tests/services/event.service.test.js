const db = require('../../models');
const eventService = require('../../services/event.service');

beforeEach(() => {
    jest.clearAllMocks();
    process.env.PAGE_SIZE = '10';
});

jest.mock('../../models', () => ({
    Event: {
        findOne: jest.fn(),
        findByPk: jest.fn(),
        findAndCoundAll: jest.fn(),
        create: jest.fn(),
        update: jest.fn()
    }
}));

describe('findByAttribute', () => {
    it('should return event by attribute', async () => {
        db.Event.findOne.mockResolvedValue({
            id: 1,
            title: 'Test event'
        });

        const response = await eventService.findByAttribute('id', 1);

        expect(response).toEqual({
            id: 1,
            title: 'Test event'
        });
        expect(db.Event.findOne).toHaveBeenCalledWith({
            where: { id: 1 }
        });
    });

    it('should return null if no record found', async () => {
        db.Event.findOne.mockResolvedValue(null);
        
        const response = await eventService.findByAttribute('id', 1);

        expect(response).toBeNull();
        expect(db.Event.findOne).toHaveBeenCalledWith({
            where: { id: 1 }
        });
    });
});