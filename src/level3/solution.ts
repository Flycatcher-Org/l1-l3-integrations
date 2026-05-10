import { chromium, Browser, Page } from "playwright";

async function main(): Promise<void> {
  const browser: Browser = await chromium.launch({
    headless: false,
    proxy: {
      server: "138.226.70.209:7899",
      username: "gnewamms",
      password: "dc8ptkapego7",
    },
  });
  const page: Page = await browser.newPage();

  await page.goto("https://casino.guru/gameDetailIos?gameId=10223", { waitUntil: "load" });

  // your solution here
  await new Promise((r) => setTimeout(r, 1000 * 60 * 10));

  await browser.close();
}

main().catch(console.error);
