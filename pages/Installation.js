import { expect } from '@playwright/test';

export class InstallationPage {

    constructor(page) {
        this.page = page;

        this.installation = page.getByRole('link', { name: 'Installation' }).first();
        this.intro = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: 'Introduction' }).first();
        this.usage = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: 'Usage' }).first();
        this.firstScript = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: 'First script' }).first();
        this.runningExample = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /running/i }).first();
        this.systemReq = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: 'System requirements' }).first();
        this.whatsNext = page.locator('[class*="sidebar"], aside, nav').getByRole('link', { name: /what/i }).first();

        this.heading = page.getByRole('heading', { level: 1 });
        this.rightMenu = page.locator('nav[aria-label="On this page"]');
    }

    async clickInstallation() { await this.installation.click(); }
    async verifyRightMenu() { await expect(this.rightMenu).toBeVisible(); }

    async clickIntro() { await this.intro.click(); }
    async clickUsage() { await this.usage.click(); }
    async clickFirstScript() { await this.firstScript.click(); }
    async clickRunningExample() { await this.runningExample.click(); }
    async clickSystemReq() { await this.systemReq.click(); }
    async clickWhatsNext() { await this.whatsNext.click(); }

    async verifyContent(text) {
        await expect(this.heading).toContainText(text);
    }
}
