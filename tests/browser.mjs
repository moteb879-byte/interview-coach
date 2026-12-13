import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-fake-device-for-media-stream"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
page.setDefaultTimeout(3500);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("dialog", (d) => d.accept());
const btn = (name) => page.getByRole("button", { name, exact: true }).first();
const click = (name) => btn(name).click();
const has = (s) => page.getByText(s, { exact: true }).first().waitFor();
const size = (width) => page.setViewportSize({ width, height: 840 });
async function shot(name) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: "evidence/" + name + ".png",
    fullPage: page.viewportSize().width > 900,
  });
}
async function fits() {
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    (await page.title()) + " overflow",
  );
}
try {
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await shot("dashboard");
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.tagName),
    "BUTTON",
  );
  await size(320);
  await shot("small");
  await click("القائمة");
  await page.keyboard.press("Escape");
  await page.locator("aside").waitFor({ state: "hidden" });
  await fits();
  await click("English");
  await has("Start practicing");
  await fits();
  await click("Start practicing");
  await fits();
  await page.locator("select").first().selectOption("4");
  await page.locator("select").nth(1).selectOption("1");
  await page.locator("select").nth(2).selectOption("10");
  await page.getByText(/6 available/).waitFor();
  await fits();
  await click("العربية");
  await fits();
  await shot("setup");
  await size(375);
  await page.locator("select").first().selectOption("0");
  await page.locator("select").nth(1).selectOption("-1");
  await page.locator("select").nth(2).selectOption("5");
  await click("بدء المقابلة");
  await fits();
  await shot("interview");
  const input = page.locator("textarea");
  await input.fill("Synthetic practice • تجربة افتراضية");
  await click("English");
  await has("Next");
  assert.equal(await input.inputValue(), "Synthetic practice • تجربة افتراضية");
  await click("Pause");
  await has("Session paused");
  await click("Resume");
  await click("Next");
  await click("Previous");
  assert.match(await input.inputValue(), /Synthetic/);
  await click("Next");
  await click("Skip");
  await click("Skip");
  await click("Skip");
  await click("Review");
  await fits();
  await shot("review");
  for (const [k, n] of [4, 3, 2, 3].entries())
    await page
      .getByRole("group")
      .nth(k)
      .getByText(String(n), { exact: true })
      .click();
  await click("Save & see results");
  await has("75%");
  await has("1/5");
  await fits();
  await shot("results-mobile");
  await size(1366);
  await shot("results");
  await page.pdf({ path: "evidence/print.pdf", format: "A4" });
  await page.reload({ waitUntil: "networkidle" });
  await has("75%");
  assert.ok(
    !(await page.evaluate(() => JSON.stringify(localStorage))).includes(
      "Synthetic",
    ),
  );
  await click("History & progress");
  await shot("history");
  await click("Delete session");
  await has("No sessions yet");
  await click("Question bank");
  await page.locator("input").fill("zzzxxx");
  await has("No matches");
  await click("Clear filters");
  await click("Favorite G01");
  await click("Favorites");
  assert.equal(await page.locator("details").count(), 1);
  await page.locator("summary").click();
  await click("Toggle theme");
  await shot("bank");
  await click("Practice question");
  await click("Cancel session");
  await click("Learning library");
  await page.locator("input").first().check();
  await click("Settings");
  await page.locator("select").selectOption("60");
  await click("Reset local data");
  await has("الخصوصية");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("coach.v1")),
    null,
  );
  await page.evaluate(() => localStorage.setItem("coach.v1", "{"));
  await page.reload({ waitUntil: "networkidle" });
  await page.locator("main").getByRole("alert").waitFor();
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
  await click("English");
  await click("Start practicing");
  await click("Begin interview");
  await input.fill("Synthetic timeout");
  await page.evaluate(() => {
    const now = Date.now();
    Date.now = () => now + 125000;
  });
  await has("Time is up. You can keep writing.");
  assert.equal(await input.inputValue(), "Synthetic timeout");
  await click("Cancel session");
  await page.evaluate(() => {
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      configurable: true,
      value: () =>
        Promise.reject(new DOMException("Denied", "NotAllowedError")),
    });
  });
  await click("Start practicing");
  await click("Begin interview");
  await click("Record locally");
  await page.getByText(/Recording unavailable/).waitFor();
  await input.fill("Synthetic fallback");
  await click("Cancel session");
  await page.reload({ waitUntil: "networkidle" });
  await page.context().grantPermissions(["microphone"]);
  await click("Start practicing");
  await click("Begin interview");
  await click("Record locally");
  await btn("Stop & keep").waitFor();
  await page.waitForTimeout(650);
  await click("Stop & keep");
  await page.locator("audio").waitFor();
  await page.locator("audio").evaluate((a) => a.play());
  await click("Delete audio");
  assert.equal(await page.locator("audio").count(), 0);
  await click("Record locally");
  await btn("Stop & keep").waitFor();
  await page.waitForTimeout(650);
  await click("Stop & keep");
  await page.locator("audio").waitFor();
  await click("End & review");
  await page.getByRole("group").first().waitFor();
  await click("Cancel session");
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw Error("Synthetic quota");
    };
  });
  await click("Toggle theme");
  await page.locator("main").getByRole("alert").waitFor();
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  await browser.close();
}
