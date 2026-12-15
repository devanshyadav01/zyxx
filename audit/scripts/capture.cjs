/** Playwright visual baselines. node capture.cjs [origin] [output] [page,page] [width,width]
 * Optional ROUTES_JSON={"item":"/..."} override, WORKERS, CHROME_CHANNEL. */
const fs=require('node:fs'),path=require('node:path'),{ chromium }=require('playwright'),sharp=require('sharp');
const [origin='https://yumix.webflow.io/',root=path.join(__dirname,'ref'),only='',sizes='']=process.argv.slice(2);
const widths={1440:900,768:1024,390:844,1920:1080,1280:800,1024:768,430:932,375:812};
const routes={home:'/',menu:'/menu','food-categories':'/food-categories',about:'/about',blog:'/blog','contact-us':'/contact-us',category:'/food-categories/main-dishes',item:'/food-item/lemon-mint-iced-tea',article:'/blogs/how-to-host-the-ultimate-party',terms:'/terms-conditions',privacy:'/privacy-policy','404':'/404',style:'/style-guide',...JSON.parse(process.env.ROUTES_JSON||'{}')};
const jobs=[];
for(const name of only?only.split(','):['home',...Object.keys(routes).filter(x=>x!=='home')])for(const width of sizes?sizes.split(',').map(Number):name==='home'?[1440,768,390,1920,1280,1024,430,375]:[1440,768,390])jobs.push({name,width,height:widths[width]||900,route:routes[name]});
const selector='header,main > section,main > article,footer';
function inspect(selector){
 const props='display position top right bottom left width height minWidth maxWidth minHeight maxHeight margin padding gap rowGap columnGap alignItems justifyContent justifyItems alignSelf flexDirection flexWrap flex gridTemplateColumns gridTemplateRows overflow color backgroundColor backgroundSize backgroundPosition backgroundRepeat border borderRadius boxShadow fontFamily fontSize fontWeight fontStyle lineHeight letterSpacing textAlign textTransform textDecorationLine whiteSpace objectFit objectPosition opacity visibility zIndex transform transformOrigin animation transition'.split(' ');
 const get=e=>{let s=getComputedStyle(e),r=e.getBoundingClientRect();return {tag:e.tagName.toLowerCase(),class:e.getAttribute('class')||'',x:+(r.x+scrollX).toFixed(2),y:+(r.y+scrollY).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2),text:e.matches('h1,h2,h3,h4,p,a,button,label')?e.innerText.slice(0,135):undefined,style:Object.fromEntries(props.map(k=>[k,s[k]]))}};
 let sections=[...document.querySelectorAll(selector)];
 if(!sections.some(e=>e.matches('section,article'))) {
   sections=[...document.querySelectorAll('header,section,article,._404-section,footer')].filter(e=>!e.parentElement.closest('section,article,header,footer'));
   if(sections.length<=2)sections=[...document.querySelectorAll('header,main,footer')];
  };if(sections.length<2)sections=[...document.querySelectorAll('header,section,article,footer')].filter(e=>!e.parentElement.closest('section,article,header,footer'));
 const elements=[];
 for(const [index,e] of sections.entries()){
  const seen=new Set();
  for(let el of [e,...e.querySelectorAll('*')]){
   if(!el.matches('div,section,header,nav,article,footer,ul,li,a,p,h1,h2,h3,h4,h5,img,svg,button,form,input,video,textarea,span,label,figure'))continue;
   const key=el.localName+':'+el.getAttribute('class');
   if(seen.has(key))continue;
   seen.add(key);
   elements.push({section:index,...get(el)});
  }
 }
 return {url:location.href,viewport:{width:innerWidth,height:innerHeight},scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,sections:sections.map(get),elements,links:[...new Set([...document.links].map(a=>a.getAttribute('href')).filter(Boolean))],brokenImages:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),animations:document.getAnimations().map(a=>({target:a.effect?.target?.className,time:a.effect?.getTiming()}))};
}
function state(el){let s=getComputedStyle(el),r=el.getBoundingClientRect();return{color:s.color,bg:s.backgroundColor,border:s.border,opacity:s.opacity,transform:s.transform,transition:s.transition,width:r.width,height:r.height,img:el.querySelector('img')&&getComputedStyle(el.querySelector('img')).transform}}
async function run(context,{name,width,height,route}){
 const p=await context.newPage();p.setDefaultTimeout(6000);
 const dir=path.join(root,name,String(width));fs.mkdirSync(dir,{recursive:true});
 const errors=[],file=x=>path.join(dir,x),shot=(x,fullPage=false)=>p.screenshot({path:file(x+'.jpg'),fullPage,type:'jpeg',quality:92,timeout:45000});
 try{
  await p.setViewportSize({width,height});p.on('pageerror',e=>errors.push(e.message));
  const res=await p.goto(new URL(route,origin).href,{waitUntil:'domcontentloaded',timeout:75000});
  if(res.status()>=400&&name!=='404')throw Error('HTTP '+res.status());
  await p.addStyleTag({content:'.w-webflow-badge{display:none !important;opacity:0!important}html{scroll-behavior:auto!important}'});
  await p.evaluate(()=>{for(let i of document.images)i.loading='eager';for(let v of document.querySelectorAll('video')){v.pause();v.preload='none'}});
  await p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,9000))]));
  await p.waitForTimeout(name==='home'?2350:1550);
  if(process.env.ONLY_STATES!=='1')await shot('top');
  let metrics; if(process.env.ONLY_STATES!=='1'){
  await p.evaluate(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<document.documentElement.scrollHeight;i+=Math.floor(innerHeight*.72)){window.scrollTo(0,i);await sleep(215)}window.scrollTo(0,document.documentElement.scrollHeight);await sleep(2650);scrollTo(0,0);await Promise.race([Promise.allSettled([...document.images].map(i=>i.decode())),sleep(4500)]);await sleep(1600)});
  if(new URL(p.url()).hostname==='yumix.webflow.io')await p.evaluate(async()=>{
   const dots=document.querySelectorAll('.testimonials-slider .w-slider-dot');
   if(dots.length>2){dots[2].click();await new Promise(r=>setTimeout(r,750));}
   const st=document.createElement('style');st.textContent=[...document.querySelectorAll('.testimonial-slide')].map((e,i)=>{e.setAttribute('data-slide-frozen',i);return '[data-slide-frozen="'+i+'"]{transform:'+getComputedStyle(e).transform+'!important;transition:none!important}'}).join('');document.head.append(st);
  });
  const settled=await p.evaluate(()=>{
   if(location.hostname!=='yumix.webflow.io')return [];
   // Only scroll-reveal wrappers, never hover overlays, duplicate slides, form states or dropdowns.
   const rules=['[data-w-id]','[data-wf-target]','[stgr-slide-up]','.instagram-reels-card','.category-collection-item','.menu-section .w-dyn-item','.blog-widget','.widget-regular','.h1','.h2','.description-text','.testimonials-title-block','.rating-client-image-wrapper','.testimonials-slider-wrapper','.gallery-wrapper','.cta-text-block','.cta-subscribe-input','.section-title-block','.discount-card','.about-image','.event-title-wrap','.event-text-block','.event-category-card-wrapper','.menu-section-title-wrapper'];
   let stable=[];
   const style=document.createElement('style');
   style.textContent='[data-reveal-settled]{opacity:1!important;transform:none!important;transition:none!important}';document.head.append(style);
   rules.push('.benifits-image','.about-content-wrapper','.w-dyn-item','.event-category-card-wrapper','.instagram-button-block','.category-button-block','.category-widget','.cta-text-block','.faq-list','.faq-image-block','.gallery-wrapper','.menu-section-title-wrapper','.blog-title-block','.blog-button-wrapper','.gallery-image-wrapper','.testimonials-slider-wrapper','.instagram-reels-title-block','.instagram-reels-card','.states-counter-card','.about-image','.testimonials-title-block','.rating-client-image-wrapper','.menu-card','.section-title-block','.section-main-title','.hero-button-stack','.faq-section-title-wrap','.category-section-title-wrapper','.about-section-title-wrapper');
   for(const el of document.querySelectorAll(rules.join(','))){
    const css=getComputedStyle(el);
    if(el.closest('nav,.w-slide,.w-dropdown,.faq-list-item')||el.matches('img:not(.about-image):not(.benifits-image),a:not(.blog-widget):not(.category-widget),button')||/overlay|overly|label|arrow|icon|flip-img|tooltip|lightbox|modal|popup/i.test(el.className)||!el.offsetHeight)continue;
    if(+css.opacity<1||css.transform!=='none'||el.matches('.instagram-reels-card,.w-dyn-item,.h1,.h2,.description-text')){
      const matrix=new DOMMatrixReadOnly(css.transform==='none'?undefined:css.transform);
      if(Math.abs(matrix.a-1)<.001&&Math.abs(matrix.d-1)<.001&&Math.abs(matrix.e)<1){
       el.setAttribute('data-reveal-settled','');stable.push(el.className)
      }
    }
   }
   return stable;
  });
  metrics=await p.evaluate(inspect,selector);metrics.errors=errors;metrics.settledReveals=settled;
  const save=()=>fs.writeFileSync(file('metrics.json'),JSON.stringify(metrics,null,1));save();
  // Chrome's captureBeyondViewport resizes the Webflow canvas, resetting its IX2 reveals.
  // Keep CSS geometry constant and join true viewport samples after reveals settle.
  const H=metrics.scrollHeight;
  let jpg;
  if(process.env.TILE==='1'||H>15500){
  const frames=[];
  const hide=await p.addStyleTag({content:'html[data-tile] header:is(.header-section),html[data-tile] header[data-sticky]{visibility:hidden!important}'});
  await p.evaluate(()=>{const st=document.createElement('style');document.head.append(st);window.__freeze=st;let css='';let i=0;for(const e of document.querySelectorAll('.instagram-reels-wrapper,.testimonial-slide,.flip-img-1,.flip-img-2,.flip-img-3,.counter-train,.counter-train-up,.gallery-counter-train,.gallery-counter-train-up')){const c=getComputedStyle(e);e.setAttribute('data-motion-frame',i);css+='[data-motion-frame=\"'+(i++)+'\"]{transform:'+c.transform+'!important;opacity:'+c.opacity+'!important;transition:none!important}';}st.textContent=css;window.gsap?.globalTimeline?.pause();for(const a of document.getAnimations()){if(a.effect?.getTiming()?.iterations===Infinity)a.pause()}});
  for(let y=0;y<H;y+=height){
   const dest=Math.min(y,H-height);
   await p.evaluate(async y=>{document.documentElement.toggleAttribute('data-tile',y>0);scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},dest);
   let input=await p.screenshot({type:'jpeg',quality:94,timeout:40000});
   if(dest!==y)input=await sharp(input).extract({left:0,top:y-dest,width,height:H-y}).jpeg({quality:94}).toBuffer();
   frames.push({input,left:0,top:y});
  }
  await p.evaluate(()=>{document.documentElement.removeAttribute('data-tile');scrollTo(0,0);window.__freeze?.remove();window.gsap?.globalTimeline?.resume()});await hide.evaluate(e=>e.remove());
  jpg=await sharp({create:{width,height:H,channels:3,background:'#fff'}}).composite(frames).jpeg({quality:91}).toBuffer();

  }else{
   const cdp=await context.newCDPSession(p);
   try {
    await cdp.send('Emulation.setScriptExecutionDisabled',{value:true});
    const snap=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:91,captureBeyondViewport:true,clip:{x:0,y:0,width,height:H,scale:1}});
    jpg=Buffer.from(snap.data,'base64');
   }finally{await cdp.send('Emulation.setScriptExecutionDisabled',{value:false});await cdp.detach();}
  }
  fs.writeFileSync(file('full.jpg'),jpg);await sharp(jpg).resize({width:430,height:3300,fit:'inside'}).jpeg({quality:88}).toFile(file('mini.jpg'));
  const dim=await sharp(jpg).metadata();
  for(const [idx,s] of metrics.sections.entries()){
   const tag=String(idx).padStart(2,'0')+'-'+(s.class?.split(' ')[0]||s.tag).replace(/[^A-Za-z0-9_-]/g,'');
   const top=Math.max(0,Math.round(s.y)),height=Math.min(Math.round(s.y+s.h),dim.height)-top;
   if(height>0)await sharp(jpg).extract({left:0,top,width:dim.width,height}).jpeg({quality:90}).toFile(file(tag+'.jpg'));
  }
  console.log(name,width,'height',dim.height,'sections',metrics.sections.length,'broken',metrics.brokenImages.length,'errors',errors.length);
  }else{metrics=JSON.parse(fs.readFileSync(file('metrics.json'),'utf8'));metrics.errors=errors;}
  if(name==='home'&&[1440,768,390].includes(width)&&process.env.SKIP_STATES!=='1'){
   // Reload after Chrome's full-page resize so interactions run without screenshot-only styles.
   await p.reload({waitUntil:'domcontentloaded',timeout:70000});
   await p.addStyleTag({content:'.w-webflow-badge{display:none !important;opacity:0!important}html{scroll-behavior:auto!important}'});
   await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2800);
   metrics.states={};const states=metrics.states;
   async function test(key,sel,click,child){
    let el=p.locator(sel).first();if(!await el.isVisible())return;
    await el.evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(1250);
    let target=child?p.locator(child).first():el;
    states[key]={before:await target.evaluate(state)};
    if(click)await el.click({timeout:9500});else await el.hover({timeout:9500});
    await p.waitForTimeout(150);states[key].during=await target.evaluate(state);await p.waitForTimeout(750);states[key].after=await target.evaluate(state);
    await shot(key);if(click&&key==='mobile-open')await el.click({timeout:9000});await p.mouse.move(width-2,height-2);await p.waitForTimeout(500);
   }
   for(const args of [['nav-hover','nav a[href="/menu"]',false],['mobile-open','.w-nav-button,[aria-label="Open menu"]',true,'nav'],['hero-hover','.hero-section a[href="/menu"],main > section:first-child a[href="/menu"]',false],['card-hover','.category-section a,main > section:nth-child(2) a',false],['faq-open','.faq-item-question-wrapper,.faq-section button,details summary',true,'.faq-list-item,details']]){
    try{await test(...args)}catch(e){errors.push(args[0]+' '+e.message.slice(0,110))}
   }fs.writeFileSync(file('metrics.json'),JSON.stringify(metrics,null,1));console.log(name,width,'states',Object.keys(metrics.states),errors);
  }
 }finally{await p.close()}
}
(async()=>{const b=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});try{
 const context=await b.newContext({deviceScaleFactor:1,locale:'en-US'});
 const failed=[];async function worker(){while(jobs.length){const job=jobs.shift();try{await run(context,job)}catch(e){console.error(job.name,job.width,e.message.slice(0,210));failed.push(job)}}}
 await Promise.all(Array.from({length:+process.env.WORKERS||3},worker));if(failed.length){console.log('Failed',JSON.stringify(failed));process.exitCode=1}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
