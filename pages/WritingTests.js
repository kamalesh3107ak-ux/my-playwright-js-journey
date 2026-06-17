import { expect } from '@playwright/test';

export class WritingTestsPage {

    constructor(page) {
        this.page = page;

        this.writingTests = page.getByRole('link', { name: /writing tests/i }).first();
        this.intro = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /introduction/i }).first();
        this.assertions = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /assertions/i }).first();
        this.locators = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /locators/i }).first();
        this.testIsolation = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /test isolation/i }).first();
        this.whatsNext = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /what.*next/i }).first();

        // Heading & right menu
        this.heading = page.getByRole('heading', { level: 1 });
        this.rightMenu = page.locator('nav[aria-label="On this page"]');
    }

    async openWritingTests() {
        await this.writingTests.click();
    }

    async verifyRightMenu() {
        await expect(this.rightMenu).toBeVisible();
    }

    async clickIntro() { await this.intro.click(); }
    async clickAssertions() { await this.assertions.click(); }
    async clickLocators() { await this.locators.click(); }
    async clickTestIsolation() { await this.testIsolation.click(); }
    async clickWhatsNext() { await this.whatsNext.click(); }

    async verifyContent(text) {
        await expect(this.heading).toContainText(text);
    }
}
