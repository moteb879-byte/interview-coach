import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage({ viewport: { width: 430, height: 900 } });
  p.setDefaultTimeout(4000);
  await p.addInitScript(() =>
    Object.defineProperty(window, "MediaRecorder", { value: undefined }),
  );
  await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  await click("English");
  for (const n of [-1, 0, 4]) {
    await click(n === -1 ? "Start practicing" : "New practice");
    await click("Begin interview");
    await p.getByText(/Recording unavailable/).waitFor();
    if (n === -1) {
      await click("Pause");
      const read = () => p.locator("b[dir=ltr]").innerText();
      const time = await read();
      await p.waitForTimeout(1250);
      assert.equal(await read(), time);
      await click("Resume");
      await p.waitForTimeout(1200);
      assert.notEqual(await read(), time);
    } else await p.locator("textarea").fill("Synthetic ".repeat(30));
    await click("End & review");
    if (n >= 0)
      for (const g of await p.getByRole("group").all())
        await g.getByText(String(n), { exact: true }).click();
    await click("Save & see results");
    assert.equal(
      await p.locator(".result strong").innerText(),
      n < 0 ? "Not assessed" : n * 25 + "%",
    );
  }
  await click("History");
  assert.equal(await p.locator(".trend>div").count(), 2);
  assert.deepEqual(await p.locator(".stats strong").allInnerTexts(), [
    "3",
    "50%",
    "2",
    "0",
  ]);
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= 430),
  );
  await p.screenshot({ path: "evidence/trend.png" });
  console.log("430px extra checks passed");
} finally {
  await b.close();
}
