// The template wraps its entire terms page in an extra header. Use the measured section.
const fs=require('node:fs'),sharp=require('sharp');
(async()=>{for(const w of [1440,768,390]){
 const dir='audit/ref/terms/'+w+'/',f=dir+'metrics.json',d=JSON.parse(fs.readFileSync(f));
 if(d.sections[0].class!=='page-wrapper')continue;
 const sec=d.elements.find(e=>e.class.startsWith('terms-conditions-section'));
 if(!sec)throw Error('Terms body missing');
 const header=d.sections[1],footer=d.sections[2];
 fs.copyFileSync(f,dir+'raw-metrics.json');
 d.sections=[header,sec,footer];d.elements.forEach(e=>e.section=e.y>=footer.y?2:e.y>=sec.y?1:0);
 for(const [i,e] of d.sections.entries()){
 const y=Math.round(e.y),h=Math.round(e.y+e.h)-y;
 await sharp(dir+'full.jpg').extract({left:0,top:y,width:w,height:h}).jpeg({quality:93}).toFile(dir+'0'+i+'-'+e.class.split(' ')[0]+'.jpg');
 }
 fs.renameSync(dir+'00-page-wrapper.jpg',dir+'raw-wrapper.jpg');fs.renameSync(dir+'01-header-section.jpg',dir+'raw-header.jpg');
 fs.writeFileSync(f,JSON.stringify(d));
}})().catch(e=>{console.error(e);process.exitCode=1})
