const { getResponse } = require('../../utils/response.util');

describe('Response util tests', () => {
    it('should return response successfully', () => {
        const result = getResponse(true, 'User registered successfully', {id: 1, email: 'demouser@gmail.com'});

        expect(result).toEqual({
            status: true,
            message: 'User registered successfully',
            data: {
                id: 1,
                email: 'demouser@gmail.com'
            }
        });
    });

    it('should return response without data', () => {
        const result = getResponse(true, 'Blog created successfully');

        expect(result).toEqual({
            status: true,
            message: 'Blog created successfully'
        });
    });
});