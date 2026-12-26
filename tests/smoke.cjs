const fs = require("node:fs");
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");
const server = require("./serve.cjs");
const out = path.resolve(__dirname, "../out");
const read = file => fs.readFileSync(path.join(out,file), "utf8");

function checkExport() {
  const home = read("index.html"); for(let i=3;i<=19;i++) assert(fs.existsSync(path.join(out,"beverages",i+".webp")));
  const files = fs.readdirSync(out, {recursive:true}).filter(file => file.endsWith(".html"));
  assert(files.length >= 170, "Missing static routes");
  const photos = new Set();
  for (const file of files) {
    const html = read(file); if(html.includes("<footer>")) assert.match(html, /Developed with.*credit-heart.*map<span>z<\/span>y/i);
    for (const [,url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      const target = decodeURIComponent(url.split(/[?#]/)[0]);
      const file = path.join(out,target,target.endsWith("/") ? "index.html" : "");
      assert(fs.existsSync(file), "Missing local file " + file);
    }
    for (const [,url] of html.matchAll(/<img [^>]*src="([^"]*)"/g)) {
      if(url === "/brand/logo.svg" || url === "/beverages/3.webp" || url === "/food/3.webp") continue;
      assert.match(url, /^\/photos\/DSC\d+-\d+.webp$/);
      photos.add(url);
    }
  }
  const gallery=require("../data/gallery.json");
  assert.equal(new Set(gallery.map(p=>p.src)).size, gallery.length);
  assert.equal(photos.size,gallery.length);
  assert(home.includes("https://wa.me/919289967701?text="));
  const cards = home.match(/<section id="menus">[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...cards.matchAll(/href="([^"]+)"/g)].map(m=>m[1]), ["/menu/", "/drinks/"]);
  for (const html of [home, read("menu/index.html"), read("drinks/index.html")]) {
    assert.doesNotMatch(html, /browse food categories|\bdownload\b|href="[^"]*\.pdf/i);
  }
  for (const [,id] of home.matchAll(/href="#([^"]+)"/g)) assert(home.includes('id="'+id+'"'), id);
  for (const phrase of ["DSC04011-2160.webp","9289967701","9289967702","zyxxgurgaon@gmail.com",
    "Atul Garg","Ashish Garg","Allied Foods India","12 PM to 12 AM","2025","122102",
    "instagram.com/zyxxgurgaon","The Art of Ambience","About ZYXX","Multi-Cuisine Delights",
    "Corporate &amp; Social Gatherings","/drinks/","/menu/"]) assert(home.includes(phrase), phrase);
  for (const name of ["menu","drinks"]) assert(read("brand/"+name+".pdf").startsWith("%PDF"));
  console.log("Verified",files.length,"HTML files, local links, photos, menus and venue details");
}

async function checkBrowser() {
  const offline = process.argv.includes("--offline");
  if (!offline) await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL || "chrome"});
  try {
    for(const width of [360,768,1440]){
      const page = await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.setDefaultTimeout(6000);
      if (offline) await page.route("**/*", route => {
        const key = decodeURIComponent(new URL(route.request().url()).pathname);
        const file = path.resolve(out, "."+key, key.endsWith("/")?"index.html":"");
        if (!file.startsWith(out+path.sep) || !fs.existsSync(file)) return route.abort();
        return route.fulfill({path:file});
      });
      await page.goto(offline ? "http://zyxx.test/" : "http://127.0.0.1:"+server.address().port+"/",{waitUntil:"networkidle"});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector(".hero").naturalWidth>0));
      if(width<1001) await page.locator("header button").click();
      await page.locator("nav a[href='#gallery']").click();
      await page.getByRole("button",{name:"Bar",exact:true}).click();
      assert.equal(await page.locator("#photos button").count(),3);
      await page.locator("#photos button").first().click();
      await page.locator("dialog[open] img").waitFor();
      const src = await page.locator("dialog img").getAttribute("src");
      await page.keyboard.press("ArrowRight");
      await page.waitForFunction(old=>document.querySelector("dialog img").getAttribute("src")!==old,src);
      await page.keyboard.press("Escape");
      await page.locator("dialog").waitFor({state:"hidden"});
      const homepage = new URL("/",page.url()).href;
      page.on("download",()=>errors.push("Unexpected menu download"));
      for (const [url,selector] of [["/menu/",".drink-sheet img"],["/drinks/",".drink-sheet img"]]) {
        await page.goto(homepage,{waitUntil:"networkidle"});
        await page.locator('#menus a[href="'+url+'"] img').click();
        await page.waitForURL(homepage.slice(0,-1)+url);
        await page.locator(selector).first().waitFor();
        const pages = url === "/menu/" ? 10 : 17;
        assert.equal(await page.locator(".drink-controls option").count(), pages);
        await page.locator(".drink-controls button").nth(1).click();
        await page.locator(".drink-sheet img").evaluate(img=>img.decode());
        await page.getByText("Zoom in",{exact:true}).click();
        assert(await page.locator(".drink-sheet.enlarged").count());
        await page.locator(".drink-controls select").selectOption(String(pages-1));
        assert(await page.locator(".drink-controls button").nth(1).isDisabled());
        assert.equal(await page.locator('a[download],a[href$=".pdf"]').count(),0);
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally { await browser.close(); }
}
checkExport();
if(!process.argv.includes("--static")) checkBrowser().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());

