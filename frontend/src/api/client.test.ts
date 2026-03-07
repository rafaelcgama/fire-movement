import { describe, it, expect, vi, beforeEach } from 'vitest';
import { calculateFIRE, type CalculatorRequest } from './client';

describe('client api', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    const mockRequest: CalculatorRequest = {
        current_age: 30,
        target_retirement_age: 60,
        current_savings: 50000,
        monthly_contribution: 1500,
        annual_retirement_spending: 50000,
        risk_profile: 'moderate',
        countries: ['usa']
    };

    it('calls fetch with correct parameters and returns data on success', async () => {
        const mockResponse = { magic_number: 1000000 };

        globalThis.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockResponse,
        });

        const result = await calculateFIRE(mockRequest);

        expect(globalThis.fetch).toHaveBeenCalledWith('/api/v1/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(mockRequest),
        });
        expect(result).toEqual(mockResponse);
    });

    it('throws an error when response is not ok', async () => {
        globalThis.fetch = vi.fn().mockResolvedValue({
            ok: false,
            status: 400,
            text: async () => 'Validation Error',
        });

        await expect(calculateFIRE(mockRequest)).rejects.toThrow('API error: 400 Validation Error');
    });
});
