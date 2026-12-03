const db = require('../../models');
const blogService = require('../../services/blog.service');

beforeEach(() => {
    jest.clearAllMocks();
    process.env.PAGE_SIZE = '10';
});

jest.mock('../../models', () => ({
    Blog: {
        findOne: jest.fn(),
        findAndCountAll: jest.fn(),
        findByPk: jest.fn(),
        create: jest.fn(),
        update: jest.fn()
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

describe('getDetails', () => {
    it('should return blog details by id', async () => {
        db.Blog.findByPk.mockResolvedValue({
            id: 1,
            title: 'Test blog'
        });

        const response = await blogService.getDetails(1);

        expect(response).toEqual({
            id: 1,
            title: 'Test blog'
        });
        expect(db.Blog.findByPk).toHaveBeenCalledWith(1);
    });

    it('should return null when blog not found', async () => {
        db.Blog.findByPk.mockResolvedValue(null);

        const response = await blogService.getDetails(1);

        expect(response).toBeNull();
        expect(db.Blog.findByPk).toHaveBeenCalledWith(1);
    });
});

/*
describe('getListing', () => {
    it('should return blog listing', async () => {
        db.Blog.findAndCountAll.mockResolvedValue({ 
            count: 2,
            rows: [
                {
                    id: 1,
                    title: 'Test blog 1'
                },
                {
                    id: 2,
                    title: 'Test blog 2'
                }
            ]
        });

        const response = await blogService.getListing(1);

        expect(response).toEqual({
            records: [{
                id: 1,
                    title: 'Test blog 1'
                }, {
                id: 2,
                title: 'Test blog 2'
            }],
            page_number: 1,
            total_records: 2
        });
        expect(db.Blog.findAndCountAll).toHaveBeenCalledWith({
            where: {},
            limit: 10,
            offset: 0
        });
    });

    it('should return empty list when no data found', async () => {
        db.Blog.findAndCountAll.mockResolvedValue([]);

        const response = await blogService.getListing(1);

        expect(response).toEqual({
            page_number: 1,
            records: undefined,
            total_records: undefined
        });
        expect(db.Blog.findAndCountAll).toHaveBeenCalledWith({
            where: {},
            limit: 10,
            offset: 0
        });
    });
});
*/

describe('createRecord', () => {
    it('should create blog successfully', async () => {
        db.Blog.create.mockResolvedValue({
            id: 1,
            title: 'Test blog',
            banner: 'blog.jpeg'
        });

        const response = await blogService.createRecord({
            id: 1,
            title: 'Test blog'
        }, 'blog.jpeg');

        expect(response).toEqual({
            id: 1,
            title: 'Test blog',
            banner: 'blog.jpeg'
        });
        expect(db.Blog.create).toHaveBeenCalledWith({
            id: 1,
            title: 'Test blog',
            banner: 'blog.jpeg'
        });
    });
});

describe('updateRecord', () => {
    it('should update blog successfully', async () => {
        db.Blog.update.mockResolvedValue([1]);

        await blogService.updateRecord(1, {
            title: 'Test blog 1'
        });

        expect(db.Blog.update).toHaveBeenCalledWith({
            title: 'Test blog 1'
        }, {
            where: { id: 1}
        });
    });
});