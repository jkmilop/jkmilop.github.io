import { chromium, firefox, webkit } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, mkdirSync, readdirSync } from "node:fs";
import { content, paths, base } from "../src/data.ts";
import assert from "node:assert/strict";
const origin = process.env.ORIGIN || "http://127.0.0.1:4321";
const privateData =
  /[\w.+-]+@[\w.-]+\.[a-z]{2,}|mailto:|tel:|\+57[ -]?3\d{2}|TechTeems|Conexxion SURA/i;
for (const folder of ["public", "dist", "src"]) {
  for (const file of readdirSync(folder, { recursive: true })) {
    const f = folder + "/" + file;
    if (/\.(html|astro|ts|xml|svg|txt)$/.test(file))
      assert(!privateData.test(readFileSync(f, "utf8")), f);
    if (file.endsWith(".pdf")) {
      const info = execFileSync("pdfinfo", [f], { encoding: "utf8" });
      const raw = execFileSync("pdftotext", [f, "-"], { encoding: "utf8" });
      assert(
        /Pages:\s+1\b/.test(info) &&
          raw.includes("jkmilop") &&
          !privateData.test(raw + info + readFileSync(f, "latin1")),
        f,
      );
    }
  }
}
mkdirSync("reports", { recursive: true });
const errors = [];
for (const type of process.env.QUICK
  ? [chromium]
  : [chromium, firefox, webkit]) {
  const browser = await type.launch();
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    for (const l of [0, 1]) {
      const { url } = content(l);
      for (const id of paths[l].keys()) {
        const path = url(id);
        const res = await page.goto(origin + path);
        assert.equal(res.status(), 200, path);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator("h1").count(), 1);
        assert.equal(
          await page.locator("link[rel=canonical]").getAttribute("href"),
          base + path,
        );
        assert.equal(
          await page
            .locator(".lang a")
            .nth(1 - l)
            .getAttribute("href"),
          url(id, 1 - l),
        );
        for (const href of await page
          .locator("a")
          .evaluateAll((as) => as.map((a) => a.getAttribute("href")))) {
          if (href.startsWith("https:")) continue;
          const [target, hash] = href.split("#");
          if (target) assert(existsSync("dist" + target), href);
          if (hash)
            assert(
              readFileSync(
                "dist" + (target || path) + "index.html",
                "utf8",
              ).includes('id="' + hash + '"'),
              href,
            );
        }
        for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
          await page.setViewportSize({ width, height: 900 });
          if (
            await page.evaluate(
              () => document.documentElement.scrollWidth > innerWidth,
            )
          )
            errors.push([type.name(), path, width]);
          if (
            type === chromium &&
            [390, 1440].includes(width) &&
            [0, 1, 2, 3].includes(id)
          )
            await page.screenshot({
              path: "reports/" + l + "-" + id + "-" + width + ".png",
              fullPage: true,
            });
        }
        if (type === chromium) {
          const result = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          for (const v of result.violations)
            errors.push([path, v.id, v.nodes[0].target]);
        }
        if (!id) {
          await page.keyboard.press("Tab");
          await page.keyboard.press("Enter");
          await page.waitForURL("**/#main", { timeout: 5000 });
          assert(page.url().endsWith("#main"));
          for (const a of await page.locator("a[download]").all()) {
            const [d] = await Promise.all([
              page.waitForEvent("download"),
              a.click(),
            ]);
            assert.equal(await d.failure(), null);
          }
        }
      }
    }
    console.log(type.name(), errors.slice(0, 5));
  } finally {
    await browser.close();
  }
}
assert.equal(errors.length, 0);
