const db = require('../../models');
const blogService = require('../../services/blog.service');

beforeEach(() => {
    jest.clearAllMocks();
    process.env.PAGE_SIZE = '10';
});

jest.mock('../../models', () => ({
    Blog: {
        findOne: jest.fn(),
        findAll: jest.fn(),
        findByPk: jest.fn()
    }
}));

describe('findByAttribute', () => {
    it('should return blog by attribute', async () => {
        db.Blog.findOne.mockResolvedValue({
            id: 1,
            title: 'Test blog'
        });

        const response = await blogService.findByAttribute('id', 1);

        expect(response.id).toBe(1);
        expect(db.Blog.findOne).toHaveBeenCalledWith({ 
            where: { id: 1 }
        });
    });

    it('should return null when blog not exist', async () => {
        db.Blog.findOne.mockResolvedValue(null);

        const response = await blogService.findByAttribute('id', 1);

        expect(response).toBeNull();
        expect(db.Blog.findOne).toHaveBeenCalledWith({
            where: { id: 1 }
        });
    });
});