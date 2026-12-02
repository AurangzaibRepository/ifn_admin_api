const { formatDate, formatListing } = require('../../utils/formatter.util');

describe('Formatter utilities tests', () => {
    it('should format date successfully', () => {
        const result = formatDate('2026-05-01');
        
        expect(result).toBe('01/05/2026');
    });

    it('should format date return null for invalid date', () => {
        const result = formatDate('2026-01ss');

        expect(result).toBeNull();
    });

    it('should format listing successfully', () => {
        const result = formatListing(1, 10, {});

        expect(result).toEqual({
            records: {},
            page_number: 1,
            total_records: 10 
        });
    });
});