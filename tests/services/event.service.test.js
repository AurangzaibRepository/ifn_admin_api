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
        findAndCountAll: jest.fn(),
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

describe('getListing', () => {
    it('should return event listing', async () => {
        db.Event.findAndCountAll.mockResolvedValue({
            count: 2,
            rows: [{
                id: 1,
                title: 'Test event1'
            }, {
                id: 2,
                title: 'Test event2'
            }]
        });

        const response = await eventService.getListing(1);

        expect(response).toEqual({
            records: [{
                id: 1,
                title: 'Test event1'
            }, {
                id: 2,
                title: 'Test event2'
            }],
            page_number: 1,
            total_records: 2
        });
        expect(db.Event.findAndCountAll).toHaveBeenCalledWith({
            where: {},
            limit: undefined,
            offset: 0
        });
    });
});


describe('getDetails', () => {
    it('should return event details', async () => {
        const eventData = {
            id: 1,
            title: 'Test event',
            EventRegistrations: [
                {
                    User: {
                        first_name: 'Demo',
                        last_name: 'User',
                        email: 'demo@gmail.com',
                        picture: 'user.jpg'
                    }
                }
            ]
        };

       db.Event.findByPk.mockResolvedValue({
        toJSON: () => eventData
        });

        const response = await eventService.getDetails(1);

        expect(response).toEqual({
            id: 1,
            title: 'Test event',
            registrations: [
                {
                    first_name: 'Demo',
                    last_name: 'User',
                    email: 'demo@gmail.com',
                    picture: 'user.jpg'
                }
            ]
        });
        expect(db.Event.findByPk).toHaveBeenCalledWith(1, {
            include: {
                model: db.EventRegistration
            }
        });
    });

    it('should return null if no event found', async () => {
        db.Event.findByPk.mockResolvedValue(null);

        const response = await eventService.getDetails(1);

        expect(response).toBeNull();
        expect(db.Event.findByPk).toHaveBeenCalledWith(1, {
            include: {
                model: db.EventRegistration
            }
        });
    });
});

describe('createRecord', () => {
    it('should create event', async () => {
        db.Event.create.mockResolvedValue({
            id: 1,
            title: 'Test event',
            picture: 'event.jpg',
            createdBy: 1
        });

        const response = await eventService.createRecord({
            title: 'Test event'
        }, 'event.jpg');

        expect(response).toEqual({
            id: 1,
            title: 'Test event',
            picture: 'event.jpg',
            createdBy: 1
        });
        expect(db.Event.create).toHaveBeenCalledWith({
             title: 'Test event',
            picture: 'event.jpg',
            createdBy: 1
        });
    });
});

describe('updateRecord', () => {
    it('should update event', async () => {
        db.Event.update.mockResolvedValue(1);

        await eventService.updateRecord(1, {
            title: 'Test event updated'
        });

        expect(db.Event.update).toHaveBeenCalledWith({
            title: 'Test event updated'
        }, {
            where: { id: 1 }
        });
    });
});