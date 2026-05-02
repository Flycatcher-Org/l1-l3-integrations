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

  await page.goto("https://casino.guru/gameDetailIos?gameId=10223", { waitUntil: "load" });

  // your solution here
  await new Promise((r) => setTimeout(r, 1000 * 60 * 10));

  await browser.close();
}

main().catch(console.error);
