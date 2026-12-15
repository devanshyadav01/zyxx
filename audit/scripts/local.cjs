// node work/local.cjs http://localhost:3000/ D:/path/to/local [home,about] [1440,768,390]
// Uses the same device scale, heights and route keys as capture.cjs.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
sharp.cache(false);
sharp.concurrency(2);
const [origin, root, only='', sizes=''] = process.argv.slice(2);
if (!origin || !root) throw Error('Pass an origin and an output folder.');
const heights = {1440:900,768:1024,390:844,1920:1080,1280:800,1024:768,430:932,375:812};
const routes = {
  home:'/', menu:'/menu/', 'food-categories':'/food-categories/', about:'/about/', blog:'/blog/',
  'contact-us':'/contact-us/', category:'/food-categories/signature-dishes/', item:'/food-item/laal-naan-labneh/',
  article:'/blogs/first-visit-to-zyxx/', terms:'/terms-conditions/', privacy:'/privacy-policy/',
  '404':'/404.html', style:'/style-guide/', ...JSON.parse(process.env.ROUTES_JSON || '{}')
};
const jobs = [];
for (const name of only ? only.split(',') : ['home', ...Object.keys(routes).filter(x=>x!=='home')]) {
  if (!Object.hasOwn(routes, name)) throw Error('Unknown route '+name);
  for (const width of sizes ? sizes.split(',').map(Number) : name==='home' ? [1440,768,390,1920,1280,1024,430,375] : [1440,768,390]) {
    if(!Number.isInteger(width)||width<100) throw Error('Invalid viewport width');
    jobs.push({name,width,height:heights[width]||900});
  }
}

function inspect(){
  const props='display position top left width height maxWidth maxHeight minWidth minHeight margin padding gap rowGap columnGap alignItems justifyContent flexDirection gridTemplateColumns overflow color backgroundColor backgroundSize backgroundPosition backgroundRepeat border borderRadius boxShadow fontFamily fontSize fontWeight fontStyle lineHeight letterSpacing textAlign textTransform textDecorationLine whiteSpace objectFit objectPosition opacity visibility zIndex transform transition'.split(' ');
  function get(el){
    const s=getComputedStyle(el), r=el.getBoundingClientRect();
    return {
      tag:el.localName, class:el.getAttribute('class')||'',
      x:+(r.x+scrollX).toFixed(2), y:+(r.y+scrollY).toFixed(2),
      w:+r.width.toFixed(2), h:+r.height.toFixed(2),
      text:el.matches('h1,h2,h3,h4,h5,h6,p,a,button,label')?el.innerText?.slice(0,135):undefined,
      src:el.matches('img')?el.getAttribute('src'):undefined,
      style:Object.fromEntries(props.map(k=>[k,s[k]]))
    };
  }
  let regions=[...document.querySelectorAll('header,main > section,main > .brandGuide > section,main > article,footer')].filter(e=>!e.parentElement.closest('section,article,footer,header'));
  if(!regions.some(el=>el.matches('section,article'))) regions=[...document.querySelectorAll('header,main,footer')];
  const elements=[];
  for(const [section,region] of regions.entries()){
    const seen=new Set();
    for(const el of [region,...region.querySelectorAll('h1,h2,h3,h4,h5,h6,p,a,nav,button,div,img,svg,form,textarea,label,input,span,ul,li,figure,article,summary')]){
      const attr=el.getAttribute('class')||'';
      const key=el.localName+':'+attr+':'+(el.parentElement?.getAttribute('class')||'')+':'+(el.matches('nav a')?el.getAttribute('href'):'');
      if(seen.has(key)||!el.getClientRects().length)continue;
      seen.add(key);
      elements.push({section,...get(el)});
    }
  }
  return {
    url:location.href,title:document.title,viewport:{width:innerWidth,height:innerHeight},
    scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,
    overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),
    sections:regions.map(get),elements,
    links:[...new Set([...document.links].map(e=>e.getAttribute('href')).filter(Boolean))],
    brokenImages:[...new Set([...document.images].filter(i=>!i.naturalWidth).map(i=>i.currentSrc||i.src))],
    fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight})),
    hiddenReveals:[...document.querySelectorAll('[data-reveal],[data-enter]')].filter(e=>e.offsetHeight&&+getComputedStyle(e).opacity===0).map(e=>e.className)
  };
}
async function run(ctx,{name,width,height}){
  const page=await ctx.newPage(), errors=[],failedResources=[];
  const dir=path.join(root,name,String(width)),file=x=>path.join(dir,x);
  fs.mkdirSync(dir,{recursive:true});
  try {
    await page.setViewportSize({width,height});
    page.setDefaultTimeout(8000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{
      if(r.status()>=400&&r.request().resourceType()!=='document'&&new URL(r.url()).origin===new URL(origin).origin)failedResources.push({url:r.url(),status:r.status()});
    });
    const response=await page.goto(new URL(routes[name],origin).href,{waitUntil:'domcontentloaded',timeout:90000});
    const status=response.status();
    if(status>=400&&name!=='404')throw Error('HTTP '+status+' '+page.url());
    await page.waitForSelector('main, section, h1',{state:'attached'});await page.waitForLoadState('load',{timeout:9000}).catch(()=>{});
    await page.evaluate(async()=>{
      const tick=()=>new Promise(r=>requestAnimationFrame(r));
      const timeout=ms=>new Promise(r=>setTimeout(r,ms));
      document.documentElement.style.scrollBehavior='auto';
      for(const img of document.images)if(img.loading==='lazy')img.loading='eager';
      for(const v of document.querySelectorAll('video')) v.pause();await document.fonts.ready;
      // Wait for hydration and real scroll observers before measuring the settled page.
      await tick();await tick();
      const end=document.documentElement.scrollHeight;
      for(let y=0;y<end;y+=Math.floor(innerHeight*.85)){scrollTo(0,y);await tick()}
      scrollTo(0,end);await tick();scrollTo(0,0);
      await Promise.race([Promise.allSettled([document.fonts.ready,...[...document.images].map(i=>i.decode())]),timeout(15000)]);
      await tick();await tick();
    });
    const metrics=await page.evaluate(inspect);
    Object.assign(metrics,{status,errors,failedResources});
    const H=metrics.scrollHeight;
    let full;
    if(H<15500)full=await page.screenshot({type:'jpeg',quality:92,fullPage:true,timeout:90000});
    else {
      const frames=[];
      for(let y=0;y<H;y+=height){
        const dest=Math.min(y,H-height);
        await page.evaluate(async y=>{document.querySelector('header').style.visibility=y?'hidden':'';scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},dest);
        let input=await page.screenshot({type:'jpeg',quality:94,timeout:40000});
        if(dest!==y)input=await sharp(input).extract({left:0,top:y-dest,width,height:H-y}).jpeg({quality:94}).toBuffer();
        frames.push({input,left:0,top:y});
      }
      full=await sharp({create:{width,height:H,channels:3,background:'#fff'}}).composite(frames).jpeg({quality:92}).toBuffer();
    }
    await page.close();
    fs.writeFileSync(file('full.jpg'),full);
    fs.writeFileSync(file('metrics.json'),JSON.stringify(metrics));
    // Decode once for all section crops.
    const {data,info}=await sharp(full).raw().toBuffer({resolveWithObject:true});
    const img=()=>sharp(data,{raw:{width:info.width,height:info.height,channels:info.channels}});
    await img().extract({left:0,top:0,width,height:Math.min(H,height)}).jpeg({quality:92}).toFile(file('top.jpg'));
    await img().resize({width:430,height:3300,fit:'inside'}).jpeg({quality:87}).toFile(file('mini.jpg'));
    for(const [i,s] of metrics.sections.entries()){
      const top=Math.max(0,Math.round(s.y)),h=Math.min(Math.round(s.y+s.h),H)-top;
      if(h<=0)continue;
      const label=(s.class.split(/\s+/).filter(x=>!['section','cream','charcoal','pattern','dark','light'].includes(x))[0]||s.tag).replace(/[^a-z0-9_-]/ig,'');
      await img().extract({left:0,top,width,height:h}).jpeg({quality:90}).toFile(file(String(i).padStart(2,'0')+'-'+label+'.jpg'));
    }
    console.log(name,width,'height',H,'sections',metrics.sections.length,'overflow',metrics.overflow,'broken',metrics.brokenImages.length,'errors',errors.length,'resources',failedResources.length,'hidden',metrics.hiddenReveals.length);
    if(metrics.overflow||metrics.brokenImages.length||errors.length||failedResources.length||metrics.hiddenReveals.length)process.exitCode=1;
  }finally{if(!page.isClosed())await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
  try{
    const ctx=await browser.newContext({reducedMotion:'reduce',deviceScaleFactor:1,locale:'en-US',serviceWorkers:'block'});
    // Keep tests local and prevent map or social frames from delaying screenshots.
    await ctx.route('**/*',route=>{
      const u=new URL(route.request().url());
      return /^https?:$/.test(u.protocol)&&u.origin!==new URL(origin).origin ? route.fulfill({status:204,body:''}):route.continue();
    });
    async function worker(){while(jobs.length){
      const job=jobs.shift();
      try{await run(ctx,job)}catch(e){console.error(job.name,job.width,e.message);process.exitCode=1}
    }}
    await Promise.all(Array.from({length:Number(process.env.WORKERS)||3},worker));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});



