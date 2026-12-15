const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const { chromium } = require("playwright"),
  server = require("./serve.cjs");
const out = path.resolve(__dirname, "../out"),
  evidence = path.resolve(__dirname, "../audit/states");
const files = fs
  .readdirSync(out, { recursive: true })
  .filter((x) => x.endsWith(".html"));
const errors = [],
  checks = [];
function verify(value, name) {
  assert.ok(value, name);
  checks.push(name);
}
async function run() {
  let links = 0;
  for (const name of files) {
    const html = fs.readFileSync(path.join(out, name), "utf8");
    assert(!/yumix/i.test(html), "Reference branding " + name);
    assert(
      html.includes("ZYXX") &&
        html.includes("9289967701") &&
        html.includes("9289967702") &&
        html.includes("zyxxgurgaon@gmail.com"),
      name,
    );
    for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      let file = decodeURIComponent(m[1].split(/[?#]/)[0]);
      if (file.endsWith("/")) file += "index.html";
      assert(fs.existsSync(path.join(out, file)), name + " " + file);
      links++;
    }
  }
  verify(
    files.filter((f) => f.startsWith("food-item")).length === 136,
    "136 exported dishes",
  );
  verify(
    files.filter((f) => f.startsWith("food-categories")).length === 16,
    "All categories and index",
  );
  verify(
    links > 1000,
    links + " internal links and assets across " + files.length + " HTML files",
  );
  console.log(checks.join("\n"));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const root = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
    headless: true,
  });
  try {
    for (const [width, height] of [
      [1440, 900],
      [768, 1024],
      [390, 844],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "no-preference",
      });
      const folder = path.join(evidence, String(width));
      fs.mkdirSync(folder, { recursive: true });
      const snap = async (name) =>
        p.screenshot({
          path: path.join(folder, name + ".jpg"),
          quality: 91,
          type: "jpeg",
          timeout: 30000,
        });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (
          m.type() === "error" &&
          /hydration|hydrated|react error/i.test(m.text())
        )
          errors.push(m.text());
      });
      await p.route("**/*", (rt) =>
        rt.request().url().startsWith(root)
          ? rt.continue()
          : rt.fulfill({ status: 204, body: "" }),
      );
      p.setDefaultTimeout(16000);
      await p.goto(root);
      await p.waitForTimeout(1600);
      verify(
        await p
          .locator(".hero h1")
          .evaluate((e) => getComputedStyle(e).opacity === "1"),
        width + " hero entrance",
      );
      if (width < 992) {
        await p.locator(".toggle").click();
        await p.waitForTimeout(475);
        await snap("mobile-open");
        verify(await p.locator("nav").isVisible(), width + " open menu");
        await p.keyboard.press("Escape");
        await p.waitForTimeout(520);
        verify(
          !(await p.locator("nav").isVisible()),
          width + " escape closes menu",
        );
      } else {
        const menu = p.locator('nav a[href="/menu/"]');
        await menu.hover();
        await p.waitForTimeout(650);
        await snap("nav-hover");
        verify(
          (await menu.evaluate((e) => getComputedStyle(e).color)) ===
            "rgb(255, 225, 0)",
          "Menu hover",
        );
      }
      const hero = p.locator(".heroActions .btn");
      await hero.hover();
      await p.waitForTimeout(1050);
      await snap("hero-hover");
      verify(
        await hero.evaluate(
          (e) => getComputedStyle(e).backgroundColor === "rgb(255, 233, 64)",
        ),
        width + " button hover",
      );
      const card = p.locator(".categoryGrid a").first();
      await card.evaluate((e) => e.scrollIntoView({ block: "center" }));
      await p.waitForTimeout(1250);
      await card.hover();
      await p.waitForTimeout(650);
      await snap("card-hover");
      verify(
        await card
          .locator(".photo span")
          .evaluate((e) => +getComputedStyle(e).opacity === 1),
        width + " card hover",
      );
      const q = p.locator(".questions button").first();
      await q.evaluate((e) => e.scrollIntoView({ block: "center" }));
      await p.waitForTimeout(950);
      await q.click();
      await p.waitForTimeout(500);
      await snap("faq-open");
      verify(
        (await q.getAttribute("aria-expanded")) === "true" &&
          (await p.locator("#answer-0").evaluate((e) => e.offsetHeight > 0)),
        width + " FAQ open",
      );
      await q.click();
      await p.locator(".gpic").first().click();
      await p.locator("dialog[open]").waitFor();
      await p.keyboard.press("ArrowRight");
      verify(
        (await p.locator("dialog small").textContent()).startsWith("2 /"),
        width + " lightbox navigation",
      );
      await p.keyboard.press("Escape");
      const slide = await p
        .locator('.note[aria-hidden="false"] h6')
        .textContent();
      await p.getByLabel("Next slide").click();
      verify(
        slide !==
          (await p.locator('.note[aria-hidden="false"] h6').textContent()),
        width + " carousel",
      );
      verify(
        await p.locator(".signup input").evaluate((e) => !e.checkValidity()),
        width + " empty subscription invalid",
      );
      if (width === 1440) {
        await p.goto(root + "/menu/");
        await p.locator(".pager button").first().click();
        verify(
          (await p.locator(".pager button").count()) === 2,
          "Menu next page",
        );
        await p.locator(".pager button").first().click();
        await p.goto(root + "/food-categories/");
        await p.locator(".pager button").first().click();
        verify(
          (await p.locator(".categoryGrid a").count()) === 7,
          "Category pagination",
        );
        await p.goto(root + "/contact-us/");
        const form = p.locator(".info-contact-card form");
        verify(
          await form.evaluate((e) => !e.checkValidity()),
          "Blank contact invalid",
        );
        await form.locator("[name=name]").fill("Test");
        await form.locator("[name=email]").fill("invalid");
        await form.locator("textarea").fill("Test only");
        verify(
          await form.evaluate((e) => !e.checkValidity()),
          "Email validation",
        );
        await form.locator("[name=email]").fill("test@example.com");
        verify(
          await form.evaluate((e) => e.checkValidity()),
          "Valid enquiry, no submission",
        );
      }
      await p.close();
      console.log(width, "passed");
    }
    verify(errors.length === 0, JSON.stringify(errors));
    fs.writeFileSync(
      path.join(evidence, "results.json"),
      JSON.stringify({ checks, errors }, null, 2),
    );
  } finally {
    await browser.close();
  }
}
run()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
