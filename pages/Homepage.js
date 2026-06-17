import { expect } from '@playwright/test';

export class HomePage {
    constructor(page) {
        this.page = page;

        // Stable locators
        this.getStarted = page.getByRole('link', { name: /get started/i });
        this.gettingStartedList = page.getByRole('link', { name: /getting started/i });
    }

    async openSite() {
        await this.page.goto('https://playwright.dev/java/');
    }

    async clickGetStarted() {
        await this.getStarted.click();
    }

    async verifyGettingStarted() {
        await expect(this.gettingStartedList).toBeVisible();
    }
}
