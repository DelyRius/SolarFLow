import puppeteer from 'puppeteer';

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 10000 });
    
    // Login
    const isLoginPage = await page.$('input[type="email"]');
    if (isLoginPage) {
        await page.type('input[type="email"]', 'test@test.com');
        await page.type('input[type="password"]', 'password');
        await page.click('button[type="submit"]');
        await new Promise(r => setTimeout(r, 2000));
    }
    
    // Wait and check if there's any error rendered on screen, or blank root
    const root = await page.$('#root');
    const rootHtml = await page.evaluate(el => el.innerHTML, root);
    console.log("ROOT AFTER LOGIN LENGTH:", rootHtml.length);
    console.log(rootHtml.slice(0, 500));
    
    await browser.close();
})();
