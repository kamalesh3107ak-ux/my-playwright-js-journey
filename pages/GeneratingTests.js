
import { expect } from '@playwright/test';

export class GeneratingTestsPage {

    constructor(page) {
        this.page = page;

        this.generatingTests = page.getByRole('link', { name: /generating tests/i }).first();
        this.intro = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /introduction/i }).first();
        this.runningCodegen = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /running codegen/i }).first();
        this.recordingTest = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /recording a test/i }).first();
        this.generatingLocators = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /generating locators/i }).first();
        this.emulation = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /emulation/i }).first();
        this.whatsNext = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /what.*next/i }).first();

        // Page heading and right menu
        this.heading = page.getByRole('heading', { level: 1 });
        this.rightMenu = page.locator('nav[aria-label="On this page"]');
    }

    async openGeneratingTests() {
        await this.generatingTests.click();
    }

    async verifyRightMenu() {
        await expect(this.rightMenu).toBeVisible();
    }

    async clickIntro() { await this.intro.click(); }
    async clickRunningCodegen() { await this.runningCodegen.click(); }
    async clickRecordingTest() { await this.recordingTest.click(); }
    async clickGeneratingLocators() { await this.generatingLocators.click(); }
    async clickEmulation() { await this.emulation.click(); }
    async clickWhatsNext() { await this.whatsNext.click(); }

    async verifyContent(text) {
        await expect(this.heading).toContainText(text);
    }
} 