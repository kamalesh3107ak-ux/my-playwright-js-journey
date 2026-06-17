/*const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto('https://playwright.dev/java/');

    // Step 1: GET STARTED
    await page.getByRole('link', { name: 'Get started' }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    // Step 2: INTRODUCTION
    await page.getByRole('link', { name: 'Introduction', exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    // Step 3: USAGE
    await page.getByRole('link', { name: 'Usage', exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    // Step 4: FIRST SCRIPT
    await page.getByRole('link', { name: 'First script', exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: 'Running the Example script', exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: 'System requirements', exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "What's next", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "Writing tests", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "Introduction ", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.locator('a.table-of-contents__link[href="#assertions"]').click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.locator('a.table-of-contents__link[href="#locators"]').click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "Test Isolation ", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.locator('a.table-of-contents__link[href="#whats-next"]').waitFor({ state: 'visible' });
    await page.locator('a.table-of-contents__link[href="#whats-next"]').click();
    await page.waitForTimeout(1000); // 1 sec gap

    
    await page.getByRole('link', { name: "Generating tests", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "Introduction ", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap
    
    await page.getByRole('link', { name: "Running Codegen", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap
    
    await page.getByRole('link', { name: "Recording a test", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.getByRole('link', { name: "Generating locators", exact: true }).click();
    await page.waitForTimeout(1000); // 1 sec gap

    await page.locator('nav.table-of-contents__left-border a[href="#emulation"]').click();
    await page.waitForTimeout(1000); // 1 sec gap



    console.log(await page.title());

    await page.waitForTimeout(3000);
    await browser.close();
})();*/
