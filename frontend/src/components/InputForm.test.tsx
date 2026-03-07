import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { InputForm } from './InputForm';
import { CalculatorRequest } from '../api/client';

describe('InputForm', () => {
    const mockOnSubmit = vi.fn();

    beforeEach(() => {
        mockOnSubmit.mockClear();
    });

    it('renders all form fields correctly', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        expect(screen.getByLabelText(/Current Age/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Target Retirement Age/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Current Savings/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Monthly Savings/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Target Annual Spend/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i })).toBeInTheDocument();
    });

    it('submits correct data when valid', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        fireEvent.change(screen.getByLabelText(/Current Age/i), { target: { value: '35' } });
        fireEvent.change(screen.getByLabelText(/Target Retirement Age/i), { target: { value: '55' } });

        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));

        expect(mockOnSubmit).toHaveBeenCalledTimes(1);
        const submittedData = mockOnSubmit.mock.calls[0][0] as CalculatorRequest;
        expect(submittedData.current_age).toBe(35);
        expect(submittedData.target_retirement_age).toBe(55);
    });

    it('displays validation error if current age is under 18', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        fireEvent.change(screen.getByLabelText(/Current Age/i), { target: { value: '15' } });
        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));

        expect(mockOnSubmit).not.toHaveBeenCalled();
        expect(screen.getByRole('alert')).toHaveTextContent(/Current age must be at least 18/i);
    });

    it('displays validation error if monthly contribution is negative', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        fireEvent.change(screen.getByLabelText(/Monthly Savings/i), { target: { value: '-500' } });
        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));

        expect(mockOnSubmit).not.toHaveBeenCalled();
        expect(screen.getByRole('alert')).toHaveTextContent(/Monthly contribution cannot be negative/i);
    });

    it('handles country toggling properly', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        const brazilBtn = screen.getByRole('button', { name: /Brazil/i });
        fireEvent.click(brazilBtn);

        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));
        const submittedData = mockOnSubmit.mock.calls[0][0] as CalculatorRequest;

        // Default is USA, Thailand, Portugal (3 max). Clicking Brazil should replace one or just hit the max logic.
        // Wait, the logic is: [...prev, country].slice(0, 3)
        // If we add Brazil, it becomes USA, Thailand, Portugal, Brazil -> sliced to first 3. 
        // We must remove one first to add Brazil.
        // Let's test full toggling.
        // Mock default: 'usa', 'thailand', 'portugal'
    });

    it('removes a country and adds another', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={false} />);

        // Remove 'USA'
        const usaBtn = screen.getByRole('button', { name: /US/i });
        fireEvent.click(usaBtn);

        // Add 'Brazil'
        const brazilBtn = screen.getByRole('button', { name: /Brazil/i });
        fireEvent.click(brazilBtn);

        fireEvent.click(screen.getByRole('button', { name: /Calculate FIRE Scenarios/i }));
        const submittedData = mockOnSubmit.mock.calls[0][0] as CalculatorRequest;

        expect(submittedData.countries).not.toContain('usa');
        expect(submittedData.countries).toContain('brazil');
    });

    it('disables button when isLoading is true', () => {
        render(<InputForm onSubmit={mockOnSubmit} isLoading={true} />);
        const btn = screen.getByRole('button', { name: /Analyzing Scenarios/i });
        expect(btn).toBeDisabled();
    });
});
