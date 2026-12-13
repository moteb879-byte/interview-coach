import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-fake-device-for-media-stream"],
});
const p = await browser.newPage({ permissions: ["microphone"] });
p.setDefaultTimeout(4000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const btn = (name) => p.getByRole("button", { name, exact: true }).first();
const click = (name) => btn(name).click();
const record = async () => {
  await click("Record locally");
  await btn("Stop & keep").waitFor();
  await p.waitForTimeout(500);
};
const audio = p.locator("audio");
try {
  await p.goto(process.env.URL || "http://localhost:3000", {
    waitUntil: "networkidle",
  });
  await click("English");
  await click("Practice");
  await p.locator("select").last().selectOption("0");
  await click("Question bank");
  await p.locator("summary").first().click();
  await click("Practice question");
  const clock = await p.locator("b[dir=ltr]").innerText();
  await record();
  await click("Pause");
  await click("Resume");
  const kept = await audio.count();
  await p.setViewportSize({ width: 375, height: 840 });
  await click("Menu");
  await p.keyboard.press("Escape");
  const restored = await btn("Menu").evaluate(
    (el) => document.activeElement === el,
  );
  console.log({ clock, kept, restored });
  assert.equal(clock.trim(), "02:00");
  assert.equal(kept, 1);
  assert.ok(restored);

  await click("Menu");
  await p.screenshot({ path: "evidence/menu.png" });
  for (const key of ["Tab", "Shift+Tab"])
    for (let j = 0; j < 10; j++) {
      await p.keyboard.press(key);
      assert.ok(
        await p.evaluate(() => !!document.activeElement.closest("aside")),
      );
    }
  await click("Close");
  await p.waitForFunction(() => document.activeElement.matches(".mobile"));
  await p.setViewportSize({ width: 1024, height: 860 });
  p.once("dialog", (d) => d.accept());
  await click("Cancel session");
  await click("Start practicing");
  await click("Begin interview");
  await record();
  p.once("dialog", (d) => d.dismiss());
  await click("Skip");
  await btn("Stop & keep").waitFor();
  await btn("Next").evaluate((b) => {
    b.click();
    b.click();
  });
  await p.getByText("2 / 5", { exact: true }).waitFor();
  await record();
  await click("Previous");
  await audio.waitFor();
  await audio.evaluate((a) => a.play());
  for (let j = 0; j < 3; j++) {
    await click("Next");
    await audio.waitFor();
    await click("Previous");
    await audio.waitFor();
  }
  await click("Next");
  await click("Next");
  await record();
  await click("End & review");
  await p.waitForFunction(
    () => document.querySelectorAll("audio").length === 3,
  );
  for (const el of await audio.all()) await el.evaluate((a) => a.play());
  p.on("dialog", (d) => d.accept());
  await btn("Save & see results").evaluate((b) => {
    b.click();
    b.click();
  });
  await p.locator(".result").waitFor();
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("coach.v1")).history.length,
    ),
    1,
  );
  await p.evaluate(() =>
    localStorage.setItem(
      "coach.v1",
      JSON.stringify({
        version: 1,
        en: true,
        dark: false,
        timer: 44,
        favorites: ["unknown"],
        history: [null],
      }),
    ),
  );
  await p.reload({ waitUntil: "networkidle" });
  await p.locator("main [role=alert]").waitFor();
  await click("English");
  await p.evaluate(() => {
    const get = navigator.mediaDevices.getUserMedia.bind(
      navigator.mediaDevices,
    );
    navigator.mediaDevices.getUserMedia = async (opts) => {
      const stream = await get(opts);
      window.late = stream;
      await new Promise((r) => setTimeout(r, 700));
      return stream;
    };
  });
  await click("Start practicing");
  await click("Begin interview");
  await btn("Record locally").evaluate((b) => {
    b.click();
    b.click();
  });
  await click("Next");
  await p.waitForFunction(() =>
    window.late?.getTracks().every((t) => t.readyState === "ended"),
  );
  assert.equal(await audio.count(), 0);
  await record();
  await p.evaluate(() => window.late.getTracks().forEach((t) => t.stop()));
  await audio.waitFor();
  await audio.evaluate((a) => a.play());
  assert.deepEqual(errors, []);
  console.log("Regression checks passed");
} finally {
  await browser.close();
}
