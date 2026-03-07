
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
    it('renders the core Application shell correctly', () => {
        render(<App />);

        // Ensure that the header and initial forms render correctly
        expect(screen.getByText('FIRE Scenario Explorer')).not.toBeNull();
        expect(screen.getByText('When can you retire?')).not.toBeNull();
        expect(screen.getByText('Your Financial Context')).not.toBeNull();
    });
});
