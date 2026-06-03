import puppeteer from "puppeteer";

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 3000));

// Hero shot first (top of page)
await page.screenshot({ path: "D:/imart/shot-hero.png" });

// Scroll through the page slowly to trigger in-view animations
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  const step = window.innerHeight * 0.6;
  for (let y = 0; y < h; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 250));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 400));
});

await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: "D:/imart/shot-full.png", fullPage: true });

console.log("done; pageerrors:", errors);
await browser.close();
