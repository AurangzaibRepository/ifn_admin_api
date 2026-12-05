const db = require('../../models');
const donationService = require('../../services/donation.service');

beforeAll(() => {
    jest.clearAllMocks();
    process.env.PAGE_SIZE = '10';
});

jest.mock('../../models', () => ({
    Donation: {
        findOne: jest.fn(),
        findByPk: jest.fn(),
        findAndCountAll: jest.fn(),
        create: jest.fn(),
        update: jest.fn()
    }
}));

describe('findByAttribute', () => {
    it('should return donation by attribute', async () => {
        db.Donation.findOne.mockResolvedValue({
            id: 1,
            title: 'Test donation'
        });

        const response = await donationService.findByAttribute('id', 1);

        expect (response).toEqual({
             id: 1,
            title: 'Test donation'
        });
        expect(db.Donation.findOne).toHaveBeenCalledWith()
    });

    it('should return null if no record found', async () => {

    });
});