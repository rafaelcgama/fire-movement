import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import * as clientAPI from './api/client';

// Mock the API client
vi.mock('./api/client', async () => {
    const actual = await vi.importActual('./api/client');
    return {
        ...actual,
        calculateFIRE: vi.fn()
    };
});

describe('App Component Full Flow', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Mock scroll
        window.scrollTo = vi.fn();
    });

    const mockResponse = {
        magic_number: 1000000,
        projected_portfolio_at_retirement: 1200000,
        on_track: true,
        surplus_or_shortfall: 200000,
        retirement_age_achieved: 55,
        timeline: [],
        country_scenarios: [],
        ai_advisor_text: "You are doing great!"
    };

    it('handles successful calculation and reset', async () => {
        vi.mocked(clientAPI.calculateFIRE).mockResolvedValueOnce(mockResponse);

        render(<App />);

        // Fill form
        fireEvent.change(screen.getByLabelText(/Current Age/i), { target: { value: '30' } });

        // Submit
        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));

        // Assert Loading state
        expect(screen.getByRole('button', { name: /Analyzing Scenarios/i })).toBeDisabled();

        // Await resolution and check UI transition
        await waitFor(() => {
            expect(screen.getByText(/You can retire at 55/i)).toBeInTheDocument();
        });

        // Check API call
        expect(clientAPI.calculateFIRE).toHaveBeenCalledTimes(1);

        // Click reset
        fireEvent.click(screen.getByRole('button', { name: /Change Variables/i }));

        // Check reset
        expect(screen.getByText('Your Financial Context')).toBeInTheDocument();
        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

    it('handles API errors gracefully', async () => {
        vi.mocked(clientAPI.calculateFIRE).mockRejectedValueOnce(new Error('Network response was not ok'));

        render(<App />);

        // Submit immediately
        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));

        // Await error state
        await waitFor(() => {
            expect(screen.getByText(/Network response was not ok/i)).toBeInTheDocument();
        });

        expect(screen.getByText('Calculation Error')).toBeInTheDocument();
    });
});
