const { getLimitOffset } = require('../../utils/page.util');

describe('Page util tests', () => {
    beforeEach(() => {
        process.env.PAGE_SIZE = '10';
    });

    it('should return limit offset successfully', () => {
        const result = getLimitOffset(2);

        expect(result).toEqual({
            pageSize: 10,
            offset: 10
        });
    });

    it('should return null for 0 page number', () => {
        const result = getLimitOffset(0);

        expect(result).toBeNull();
    });

    it('should return null for invalid input', () => {
        const result = getLimitOffset('abc');

        expect(result).toBeNull();
    });
});