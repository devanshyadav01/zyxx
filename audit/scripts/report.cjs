const fs=require('node:fs'), path=require('node:path'),sharp=require('sharp');
const audit=path.join(__dirname,'..'),read=(p)=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')),names=['Header','Hero','Categories','Promotions','Menu','About','Features','Occasions','Carousel','Gallery','FAQ','Stories','Instagram','Newsletter','Footer'];
const files=(d)=>fs.readdirSync(d).filter(s=>/^\d\d-.*jpg$/.test(s)).sort();
const routes=['home','menu','food-categories','about','blog','contact-us','category','item','article','404','privacy','terms','style'];
const stats=[],items=[];let shots=0;
async function report(){
for(const route of routes)for(const w of route==='home'?[1440,768,390,1920,1280,1024,430,375]:[1440,768,390]){
 const root=route+'/'+w+'/', ref=path.join(audit,'ref',root),loc=path.join(audit,'verified',root),a=read(path.join(ref,'metrics.json')),b=read(path.join(loc,'metrics.json'));
 if(b.overflow||b.brokenImages.length||b.errors.length||b.failedResources.length||b.hiddenReveals.length)throw Error(root+' has errors');
 const height=b.viewport.height,ra=files(ref),rb=files(loc);shots+=rb.length;
 const pair=[['Viewport','top.jpg','top.jpg'],['Full page','full.jpg','full.jpg']];
 for(let i=0;i<rb.length;i++){
 let j=i;
 if(route==='terms' && ra[0].includes('page-wrapper'))j=[1,0,2][i]; if(route==='style'&&rb.length===3){if(i===1)continue;j=i===2?5:0;}
 if(!ra[j])continue;
 pair.push([route==='home'?names[i]:rb[i].replace(/^\d\d-|\.jpg$/g,''),ra[j],rb[i]]);
 }
 if(route==='home'&&[1440,768,390].includes(w))for(const state of [w===1440?'nav-hover':'mobile-open','hero-hover','card-hover','faq-open'])pair.push([state,state+'.jpg','../../../states/'+w+'/'+state+'.jpg']);
 items.push({route,w,height,root,pair,ref:a.scrollHeight,local:b.scrollHeight});
 for(const folder of [ref,loc]){const meta=await sharp(path.join(folder,'full.jpg')).metadata();if(meta.width!==w||Math.abs(meta.height-(folder===ref?a:b).scrollHeight)>1)throw Error(folder+' dimensions');}
 if(route!=='home')continue;
 const button=a.elements.find(e=>e.class.split(' ')[0]==='button-primary'&&e.section===1);
 const localBtn=b.elements.find(e=>e.class==='btn yellow'&&e.section===1);
 const ranges=[['Explore Menu',button]];
 if(w>=992)ranges.push(['Contact Us',a.elements.find(e=>e.class.startsWith('secondary-button ')&&e.section===0&&e.w>0)]);
 const imgs=await Promise.all([ref,loc].map(folder=>sharp(path.join(folder,'top.jpg')).removeAlpha().raw().toBuffer()));
 let n=0,diff=0;
 for(const [label,box] of ranges){
 if(!box)continue;
 for(let y=Math.ceil(box.y)+3;y<Math.floor(box.y+box.h)-3;y++)for(let x=Math.ceil(box.x)+4;x<Math.floor(box.x+box.w)-4;x++){
 const k=(y*w+x)*3;n++;
 if([0,1,2].some(c=>Math.abs(imgs[0][k+c]-imgs[1][k+c])>32))diff++;
 }}
 stats.push({width:w,ref:a.scrollHeight,local:b.scrollHeight,delta:b.scrollHeight-a.scrollHeight,heroDelta:+(b.sections[1].h-a.sections[1].h).toFixed(2),buttonDelta:[localBtn.x-button.x,localBtn.y-button.y,localBtn.w-button.w,localBtn.h-button.h].map(v=>+v.toFixed(2)),tested:n,changed:diff});
}
fs.writeFileSync(path.join(audit,'pixel-samples.json'),JSON.stringify(stats,null,2));
const template=fs.readFileSync(path.join(__dirname,'viewer.html'),'utf8');fs.writeFileSync(path.join(audit,'index.html'),template.replace('/*ROWS*/',JSON.stringify(items)));
let md=['# ZYXX visual comparison','',items.length+' viewport and page pairs were inspected in Chrome at device scale 1. The final set includes '+shots+' individual ZYXX sections. The [comparison viewer](audit/index.html) opens directly from disk. Select a page, viewport and section to compare images. The full dimension table is in [geometry.md](audit/geometry.md).','','## Homepage measurements','','| Width | Yumix height | ZYXX height | Change | Hero change | Button pixels above tolerance |','|---:|---:|---:|---:|---:|---:|'];
for(const s of stats)md.push('| '+[s.width,s.ref,s.local,s.delta,s.heroDelta,s.changed+' / '+s.tested].join(' | ')+' |');
md.push('','All lengths are CSS pixels. For the raster sample, the test compares the reference-position interiors of the Explore Menu button and, on desktop, the header Contact Us button. It omits the outer 3–4 px to reduce JPEG edge noise. A pixel counts as different when any RGB channel changes by more than 32 levels. The sample deliberately excludes photographs, logos, ratings and venue copy. It measures these controls only. It cannot establish a site-wide similarity percentage.','','## Corrections and remaining differences','','- The first desktop capture measured 11,088px against 11,043px. Shortening a wrapping menu heading, matching story title line height and restoring footer spacing brought the final desktop height into line.','- The second pass moved the mobile FAQ above its illustration, restored the stacked newsletter photos, adjusted mobile nav spacing and brought the hero copy and call to action to the measured positions. The last pass removed a visible photo edge on wide displays and stacked the dish information at tablet widths.','- The ZYXX wordmark, venue details, menu, unverified offer and review replacements, and illustrative photos differ intentionally. In place of fabricated reviews the carousel shows descriptions from ZYXX. Instagram cards open the supplied account. The About media area uses a slideshow.','- Different text lengths still change some sections, particularly near 1024px, in long item names, and on news and dish pages. The policy pages use short operational notes pending approved legal text. The style guide demonstrates the implemented brand and components.','- Reference screenshots use the published Yumix site. The capture script settles or reveals animated wrappers when full-page capture would otherwise hide them. Local comparison uses reduced motion. Separate normal-motion tests check interactions, with screenshots under audit/states. Animation curves and timing remain approximations.','- Linked templates were sampled at 1440, 768 and 390px with representative entries for category, dish and article pages. The smoke test checks local asset and link targets across all exported HTML. External frames are isolated during offline QA, so the map and external sites require a live connectivity check. Test widths emulate responsive layouts in Chrome. Physical devices and Safari were not tested.');
fs.writeFileSync(path.join(audit,'../VISUAL_COMPARISON.md'),md.join('\n')+'\n');console.log(items.length,shots,stats)
}
report().catch(e=>{console.error(e);process.exitCode=1});

