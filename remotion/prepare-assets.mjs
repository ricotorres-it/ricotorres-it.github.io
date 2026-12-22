import path from 'node:path';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const sourceRoot=path.dirname(fileURLToPath(import.meta.url));
const siteRoot=process.env.PORTFOLIO_SITE_ROOT||path.resolve(sourceRoot,'..');
const projects=JSON.parse(await fs.readFile(path.join(sourceRoot,'src','projects.json'),'utf8'));
const dest=path.join(sourceRoot,'public','screens');
await fs.mkdir(dest,{recursive:true});
for(const image of new Set(projects.flatMap(p=>p.scenes.map(s=>s.image).filter(Boolean)))){
  const folder=image.match(/^\d{2}-/)?'nexus-real-screenshots-redacted':'assets/images/project-screenshots';
  await fs.copyFile(path.join(siteRoot,folder,image),path.join(dest,image));
}
console.log('Ready: original public screenshot assets copied for local rendering.');
