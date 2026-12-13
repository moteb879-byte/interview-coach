import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (l) => JSON.parse(readFileSync("lib/" + l + ".json", "utf8"));
assert.deepEqual(Object.keys(read("ar")), Object.keys(read("en")));
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const errors = [];
const names = [
  "dashboard",
  "setup",
  "bank",
  "history",
  "library",
  "settings",
  "practice",
  "review",
  "results",
];
async function run(lang, mobile) {
  const p = await b.newPage({
    viewport: mobile
      ? { width: 375, height: 860 }
      : { width: 1440, height: 1000 },
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const loc = (s) => p.locator(s);
  const click = (s) => loc(s).first().click();
  const mode = mobile ? "mobile" : "desktop";
  async function nav(i) {
    if (mobile && i < 4) await loc(".bottom button").nth(i).click();
    else {
      if (mobile) await click(".mobile");
      await loc("aside nav button").nth(i).click();
    }
  }
  async function shot(n) {
    for (const width of mobile ? [320, 430, 768, 375] : [1024, 1440]) {
      await p.setViewportSize({ width, height: mobile ? 860 : 1000 });
      await p.evaluate(async () => {
        scrollTo(0, 0);
        await document.fonts.ready;
      });
      assert.equal(
        await loc("html").getAttribute("dir"),
        lang === "en" ? "ltr" : "rtl",
      );
      assert.equal(await loc("html").getAttribute("lang"), lang);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        mode + names[n],
      );
      if (width !== 375 && width !== 1440) {
        await p.screenshot({
          path:
            "evidence/widths/" + width + "-" + lang + "-" + names[n] + ".png",
        });
        continue;
      }
      await p.screenshot({
        path: "evidence/screens/" + mode + "-" + lang + "-" + names[n] + ".png",
      });
    }
  }
  await p.goto(process.env.URL || "http://localhost:3000/", {
    waitUntil: "networkidle",
  });
  if (lang === "en") await click("header .pill");
  await shot(0);
  for (let k = 0; k < 4; k++) {
    await loc(".quick").nth(k).click();
    await loc("main").waitFor();
    await nav(0);
  }
  await click("main section.card .row button");
  await nav(2);
  for (let i = 0; i < 3; i++)
    await loc("select").nth(i).selectOption(["3", "3", "0"][i]);
  assert.equal(await loc("details").count(), 6);
  await click("summary");
  await shot(2);
  await click("details button");
  p.once("dialog", (d) => d.dismiss());
  await nav(0);
  await loc("textarea").waitFor();
  p.once("dialog", (d) => d.accept());
  await nav(4);
  await click("input");
  await shot(4);
  await nav(5);
  await click("main .pill");
  await click("main .pill");
  await loc("main .pill").nth(1).click();
  await loc("select").selectOption("180");
  await shot(5);
  await click("header .pill:last-child");
  await nav(1);
  assert.equal(await loc("select").last().inputValue(), "180");
  await shot(1);
  await click("main .accent");
  await loc("textarea").fill(
    lang === "ar"
      ? "مثال افتراضي للتدريب فقط. نظمت مهام الفريق وراجعنا النتائج معاً."
      : "Fictional practice only. I organized our team tasks and we reviewed the outcome together.",
  );
  await shot(6);
  await click(".practice .row:last-child button:last-child");
  await click("main section:nth-child(2) > button");
  assert.ok(await loc("textarea").inputValue());
  await click(".practice .row:last-child button:last-child");
  for (const [k, n] of [4, 3, 2, 3].entries())
    await p.getByRole("group").nth(k).locator("button").nth(n).click();
  await shot(7);
  await click(".actions .accent");
  assert.equal(await loc(".result strong").innerText(), "75%");
  await shot(8);
  await p.evaluate(() => {
    window.print = () => {
      document.body.dataset.print = "yes";
    };
  });
  await click(".actions .accent");
  assert.equal(await loc("body").getAttribute("data-print"), "yes");
  await nav(3);
  await shot(3);
  if (!mobile) await click(".logo");
  await p.close();
  console.log(mode, lang, "passed");
}
try {
  for (const lang of ["ar", "en"])
    await Promise.all([run(lang, false), run(lang, true)]);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
