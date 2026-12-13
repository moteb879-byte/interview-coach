import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = "http://localhost:3067/interview-coach/";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage();
  const requests = [],
    errors = [];
  p.on("response", (r) => {
    requests.push(r.url());
    if (r.status() >= 400 || !r.url().startsWith(base)) errors.push(r.url());
  });
  p.on("requestfailed", (r) => errors.push(r.url()));
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base, { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "English" }).click();
  await p.getByRole("button", { name: "Start practicing" }).click();
  await p.getByRole("button", { name: "Begin interview" }).click();
  await p.locator("textarea").fill("Synthetic subpath check");
  await p.getByRole("button", { name: "End & review" }).click();
  await p.locator("[role=group]").first().waitFor();
  for (const ext of [".js", ".css", "office.jpg", ".woff2"])
    assert.ok(
      requests.some((u) => u.includes(ext)),
      ext,
    );
  assert.deepEqual(errors, []);
  console.log("Subpath passed", requests.length, "responses");
} finally {
  await b.close();
}
