import { test, expect } from '@playwright/test';

test.describe('FIRE Scenario Explorer MVP', () => {

    test('successfully loads the hero screen', async ({ page }) => {
        await page.goto('/');
        await expect(page.locator('h1')).toHaveText('FIRE Scenario Explorer');
        await expect(page.locator('h2').first()).toHaveText('When can you retire?');
    });

    test('performs a calculation and shows the result dashboard', async ({ page }) => {
        // Intercept the API call to mock the LLM response without hitting limits
        await page.route('**/api/v1/calculate', async route => {
            const json = {
                magic_number: 2500000,
                projected_portfolio_at_retirement: 3000000,
                on_track: true,
                surplus_or_shortfall: 500000,
                retirement_age_achieved: 45,
                timeline: [
                    { age: 30, portfolio_value: 50000 },
                    { age: 45, portfolio_value: 3000000 }
                ],
                country_scenarios: [
                    {
                        country: "usa",
                        name: "United States",
                        annual_cost: 100000,
                        magic_number: 2500000,
                        on_track: true,
                        retirement_age_achieved: 45
                    }
                ],
                ai_advisor_text: "You are doing great! Keep it up. By 45 you'll hit your global FIRE target."
            };
            await route.fulfill({ json });
        });

        await page.goto('/');

        // Fill the form fields
        await page.fill('input[name="current_age"]', '30');
        await page.fill('input[name="target_retirement_age"]', '45');
        await page.fill('input[name="current_savings"]', '50000');
        await page.fill('input[name="monthly_contribution"]', '2000');
        await page.fill('input[name="annual_retirement_spending"]', '100000');
        await page.selectOption('select[name="risk_profile"]', 'aggressive');

        // Make sure USA is clicked
        const usButton = page.locator('button', { hasText: 'US' });
        await expect(usButton).toBeVisible();

        // Click calculate
        await page.click('button[type="submit"]');

        // Ensure it transitions to the dashboard
        await expect(page.locator('h2').first()).toContainText('You can retire at 45 ✅');
        await expect(page.locator('text=You are doing great!')).toBeVisible();
        await expect(page.locator('h3', { hasText: 'United States' })).toBeVisible();
    });

});
