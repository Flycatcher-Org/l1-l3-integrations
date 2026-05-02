import { chromium, Browser, Page } from "playwright";

async function main(): Promise<void> {
  const browser: Browser = await chromium.launch({
    headless: false,
    proxy: {
      server: "brd.superproxy.io:22225",
      username: "brd-customer-hl_f0639d14-zone-isp_proxy3-ip-66.227.92.99",
      password: "",
    },
  });
  const page: Page = await browser.newPage();

  await page.goto("https://www.lightningmaps.org/?lang=en#m=ses;t=3;s=0;o=0;b=0.00;ts=0;z=2;y=26.753;x=-13.9485;", { waitUntil: "load" });

  // your solution here
  await new Promise((r) => setTimeout(r, 1000 * 60 * 10));

  await browser.close();
}

main().catch(console.error);
