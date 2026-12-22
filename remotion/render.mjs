import path from 'node:path';
import os from 'node:os';
// Restricted local render environments may not expose interface enumeration.
try { os.networkInterfaces(); } catch (error) {
  if (error.code !== 'ERR_SYSTEM_ERROR') throw error;
  os.networkInterfaces = () => ({lo:[{address:'127.0.0.1',netmask:'255.0.0.0',family:'IPv4',mac:'00:00:00:00:00:00',internal:true,cidr:'127.0.0.1/8'}]});
}
import fs from 'node:fs/promises';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderMedia, renderStill} from '@remotion/renderer';
import chromium from '@sparticuz/chromium';
const root=process.cwd();
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE || (process.platform==='linux' ? await chromium.executablePath() : null);
console.log('CHROMIUM',browserExecutable);
const serveUrl=await bundle({entryPoint:path.join(root,'src/index.jsx'),publicDir:path.join(root,'public'),onProgress:(p)=>{if(p===100)console.log('BUNDLE_READY');}});
const ids=process.argv.slice(2);
await fs.mkdir(path.join(root,'out'),{recursive:true});
for(const id of (ids.length?ids:['infrastructure-hero','nexus','gauzy','desktop-timer','ai-automation'])){
 const composition=await selectComposition({serveUrl,id,browserExecutable,chromiumOptions:{disableWebSecurity:false}});
 console.log('RENDER',id,composition.durationInFrames);
 await renderStill({serveUrl,composition,output:path.join(root,'out',id+'.png'),frame:48,browserExecutable,chromiumOptions:{disableWebSecurity:false}});
 await renderMedia({serveUrl,composition,codec:'h264',outputLocation:path.join(root,'out',id+'.mp4'),browserExecutable,chromiumOptions:{disableWebSecurity:false},crf:25,pixelFormat:'yuv420p',concurrency:3,muted:true,logLevel:'error',onProgress:({progress})=>{if(Math.round(progress*100)%25===0)process.stdout.write('\r'+id+' '+Math.round(progress*100)+'%');}});
 console.log('\nDONE',id);
}
