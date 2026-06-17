import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/Homepage.js';
import { InstallationPage } from '../pages/installation.js';
import { WritingTestsPage } from '../pages/WritingTests.js';
import { GeneratingTestsPage } from '../pages/GeneratingTests.js';


test('TC1-Installation  Flow', async ({ page }) => {

    const home = new HomePage(page);
    const install = new InstallationPage(page);

    await home.openSite();
    await home.clickGetStarted();
    await home.verifyGettingStarted();

    await install.clickInstallation();
    await page.waitForLoadState('load');
    await install.verifyContent('Installation');

    // Click all navigation links
    await install.clickIntro();
    await page.waitForLoadState('load');

    await install.clickUsage();
    await page.waitForLoadState('load');

    await install.clickFirstScript();
    await page.waitForLoadState('load');

    await install.clickRunningExample();
    await page.waitForLoadState('load');

    await install.clickSystemReq();
    await page.waitForLoadState('load');

    await install.clickWhatsNext();
    await page.waitForLoadState('load');
});


test('TC2 -Writing Tests  Flow', async ({ page }) => {

    const home = new HomePage(page);
    const wt = new WritingTestsPage(page);

    await home.openSite();
    await home.clickGetStarted();
    await home.verifyGettingStarted();

    await wt.openWritingTests();
    await page.waitForLoadState('load');
    await wt.verifyContent('Writing tests');

    // Click all navigation links
    await wt.clickIntro();
    await page.waitForLoadState('load');

    await wt.clickAssertions();
    await page.waitForLoadState('load');

    await wt.clickLocators();
    await page.waitForLoadState('load');

    await wt.clickTestIsolation();
    await page.waitForLoadState('load');

    await wt.clickWhatsNext();
    await page.waitForLoadState('load');
});

test('TC3 - Generating Tests  Flow', async ({ page }) => {

    const home = new HomePage(page);
    const gen = new GeneratingTestsPage(page);

    await home.openSite();
    await home.clickGetStarted();
    await home.verifyGettingStarted();

    await gen.openGeneratingTests();
    await page.waitForLoadState('load');
    await gen.verifyContent('Generating tests');

    // Click all navigation links
    await gen.clickIntro();
    await page.waitForLoadState('load');

    await gen.clickRunningCodegen();
    await page.waitForLoadState('load');

    await gen.clickRecordingTest();
    await page.waitForLoadState('load');

    await gen.clickGeneratingLocators();
    await page.waitForLoadState('load');

    await gen.clickEmulation();
    await page.waitForLoadState('load');

    await gen.clickWhatsNext();
    await page.waitForLoadState('load');
    await gen.verifyContent('What\'s next?');
});