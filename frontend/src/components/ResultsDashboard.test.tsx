import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ResultsDashboard } from './ResultsDashboard';
import type { CalculatorResponse } from '../api/client';

const mockData: CalculatorResponse = {
    magic_number: 1000000,
    projected_portfolio_at_retirement: 1200000,
    on_track: true,
    surplus_or_shortfall: 200000,
    retirement_age_achieved: 55,
    timeline: [
        { age: 30, portfolio_value: 50000 },
        { age: 31, portfolio_value: 60000 }
    ],
    country_scenarios: [
        {
            country: 'portugal',
            name: 'Portugal',
            annual_cost: 30000,
            magic_number: 750000,
            on_track: true,
            retirement_age_achieved: 45
        }
    ],
    ai_advisor_text: "You are doing great!\n\nKeep it up."
};

describe('ResultsDashboard', () => {
    it('renders on_track scenario correctly', () => {
        const mockReset = vi.fn();
        render(<ResultsDashboard data={mockData} onReset={mockReset} />);

        expect(screen.getByText(/You can retire at 55/i)).toBeInTheDocument();
        expect(screen.getByText(/Magic Number Needed:/i)).toBeInTheDocument();
        expect(screen.getByText(/You are doing great!/i)).toBeInTheDocument();
        expect(screen.getByText(/Portugal/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Change Variables/i }));
        expect(mockReset).toHaveBeenCalledTimes(1);
    });

    it('renders off_track scenario correctly', () => {
        const offTrackData = {
            ...mockData,
            on_track: false,
            surplus_or_shortfall: -500000,
            retirement_age_achieved: null
        };
        const mockReset = vi.fn();
        render(<ResultsDashboard data={offTrackData} onReset={mockReset} />);

        expect(screen.getByText(/You're 500,000 short/i)).toBeInTheDocument();
    });
});
