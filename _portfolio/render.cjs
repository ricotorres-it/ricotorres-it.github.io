// Generate static HTML with Node's standard library. GitHub Pages serves the checked-in output.
const fs = require('node:fs');
const path = require('node:path');
const icons = require('./icons.json');
const root = path.resolve(__dirname, '..');
global.window = {};
require('../data/portfolio.js');
const data = window.portfolioData;
const { site, projects, profile, socials } = data;
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = (id, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
const tags = items => `<div class="tags">${items.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
const list = items => `<ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
const link = (href, text, glyph='arrow') => `<a class="link" href="${href}">${esc(text)} ${icon(glyph,18)}</a>`;
const brand = `<svg aria-hidden="true" width="43" height="32" viewBox="0 0 54 40"><path fill="#509aff" d="M2 5h18c14 0 15 18 3 20l6 10H18l-7-14h7c6 0 6-8 1-8H2Z"/><path fill="currentColor" d="M29 5h25l-3 8h-8v22h-9V13h-1Z"/><path fill="#509aff" d="M2 17h7v18H2Z"/></svg>`;
const pagePaths = ['resume.html'];
const nav = {Home:'home', Work:'work', Experience:'experience', About:'about', Contact:'contact'};
const networks = `<div class="networks">
  <a class="link" href="${socials.email}">${icon('mail',23)} ${data.contact.email}</a>
  <a href="${socials.github}">${icon('github')} GitHub</a>
  <a href="${socials.linkedin}">${icon('linkedin')} LinkedIn</a>
</div>`;
function page(route, title, description, active, body, image='assets/images/social-preview.png'){
  const error = route === '404.html';
  const base = error ? '/' : '../'.repeat(route.split('/').length-1);
  const canonical = site.baseUrl + route;
  const filename = path.join(root, error ? route : route+'index.html');
  if (!error) pagePaths.push(route);
  const person = {"@context":"https://schema.org","@type":"Person","name":"Rico Torres","url":"https://ricotorres-it.github.io/","image":"https://ricotorres-it.github.io/assets/images/avatar.png","jobTitle":"System Administrator","email":"mailto:ricordrgz8@gmail.com","address":{"@type":"PostalAddress","addressLocality":"San Jose Del Monte","addressRegion":"Bulacan","addressCountry":"PH"},"sameAs":["https://github.com/ricotorres-it","https://www.linkedin.com/in/rico-torres-73686734b/"],"knowsAbout":["Linux","cPanel/WHM","DevOps","Git","GitHub","Bash","PowerShell","Node.js","Electron","REST APIs","n8n","OpenAI","Monitoring","Backup and Recovery","DNS","SSL/TLS"]};
  const menu = Object.entries(nav).map(([label,id])=>{
    const target = route ? (id==='home' ? base : base+'#'+id) : '#'+id;
    return `<a href="${target}"${active===id?' aria-current="page"':''}>${label}</a>`;
  }).join('\n      ');
  fs.mkdirSync(path.dirname(filename), {recursive:true});
  fs.writeFileSync(filename,`<!doctype html>
<html lang="en" id="home">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#080f1e">
  <title>${esc(title)} | Rico Torres</title>
  <meta name="description" content="${esc(description)}">
  ${error?'<meta name="robots" content="noindex,follow">':`<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="${route.startsWith('projects/primeview-')?'article':'website'}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)} | Rico Torres">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${site.baseUrl+image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)} | Rico Torres">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${site.baseUrl+image}">
  ${route?'':`<script type="application/ld+json">${JSON.stringify(person)}</script>`}
  <link rel="icon" href="${base}assets/images/favicon.svg" type="image/svg+xml">
  <script>try{if(localStorage.getItem('rico-theme')==='light')document.documentElement.dataset.theme='light'}catch{}</script>
  <link rel="stylesheet" href="${base}assets/css/portfolio.css">
  <script defer src="${base}assets/js/portfolio.js"></script>
  ${body.includes('data-pv-screenshot')?`<script defer src="${base}assets/js/engineering-enhancements.js"></script>`:''}
</head>
<body>
<a class="skip" href="#main-content">Skip to content</a>
<header class="mast">
  <div class="wrap header-row">
    <a href="${base||'#home'}" class="brand">${brand} Rico Torres</a>
    <nav id="menu" aria-label="Main">
      ${menu}
    </nav>
    <div class="controls">
      <button id="theme" aria-label="Switch to light mode" hidden>${icon('sun',22)}${icon('moon',22)}</button>
      <a class="btn" href="${base}resume.html">${icon('dl',17)} Résumé</a>
      <button id="toggle" aria-controls="menu" aria-expanded="false" aria-label="Menu" hidden>${icon('menu',24)}${icon('close',24)}</button>
    </div>
  </div>
</header>
<main class="wrap ${route?'inner':'homepage'}" id="main-content">
${body}
</main>
<footer class="wrap"><span>© 2026 Rico Torres</span><a href="#home">Back to top ${icon('up',15)}</a></footer>
</body>
</html>
`);
}

const nexus = projects.find(p => p.slug === 'primeview-nexus');
const skillIcons = ['server','terminal','workflow','branch','shield','database'];
const artwork = {
  'primeview-gauzy': ['gauzy','assets/images/project-screenshots/gauzy-task-creation.webp'],
  'primeview-desktop-timer': ['timer','assets/images/project-screenshots/desktop-timer-task-view.webp'],
  'primeview-ai-automation': ['flow','assets/images/automation.svg']
};
page('',site.title,site.description,'home',`
<section class="hero">
  <div class="intro"><img src="${profile.avatar}" alt="Rico Torres" width="56" height="56"> ${esc(profile.name)}</div>
  <h1>System Administrator <span>DevOps &amp; Infrastructure Automation</span></h1>
  <p>I manage production Linux infrastructure, deploy web and Windows desktop applications, and automate IT operations to support secure, reliable systems.</p>
  <div class="actions">
    <a class="btn primary" href="#work">Explore my work ${icon('down',18)}</a>
    <a class="btn" href="#contact">${icon('mail',18)} Get in touch</a>
  </div>
  <div class="meta"><span>${icon("pin",16)} ${esc(profile.location)}</span></div>
  <img class="visual" src="assets/images/infrastructure.svg" width="740" height="620" alt="" fetchpriority="high">
</section>
<section id="work" class="block">
  <div class="between"><h2>Selected work</h2>${link('projects/','View all projects')}</div>
  <a class="feature" href="projects/primeview-nexus/">
    <div class="feature-copy">
      <div class="mono">${esc(nexus.category)} · ${esc(nexus.status)}</div>
      <h3>${esc(nexus.title)}</h3>
      <p>${esc(nexus.shortDescription)}</p>
      <strong class="impact">${esc(nexus.impact)}</strong>
      ${tags(nexus.technologies.slice(0,4))}
      <span class="link">Read case study ${icon('out',18)}</span>
    </div>
    <div class="screen"><div class="frame">
      <div class="bar"><i></i><i></i><i></i></div>
      <img src="nexus-real-screenshots-redacted/04-timekeeping-dashboard.webp" alt="Redacted Nexus timekeeping dashboard" width="1920" height="1133">
    </div></div>
  </a>
  <div class="pair selected">
    ${projects.filter(p=>p!==nexus).map(p=>{
      const [style,image] = artwork[p.slug] || ['timer',p.thumbnail];
      return `<a class="card" href="projects/${p.slug}/">
        <div class="art ${style}"><img src="${image}" loading="lazy" alt=""></div>
        <div class="copy"><div class="mono">${esc(p.status)}</div>
          <h3>${esc(p.title)} <span class="circle">${icon('out')}</span></h3>
          <p>${esc(p.shortDescription)}</p>
          <strong class="impact">${esc(p.impact)}</strong>
        </div>
      </a>`;
    }).join('\n    ')}
  </div>
</section>
<section class="block" id="skills">
  <div class="between"><h2>Technical expertise</h2>${link('skills/','All skills & tools')}</div>
  <div class="expertise">${data.expertise.map((item,i)=>`<div>${icon(skillIcons[i],34)}<h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div>`).join('\n    ')}</div>
</section>
<section class="block split" id="about">
  <div><h2>About me</h2>
    <p>${esc(data.about.intro)}</p>
    ${link('about/#education','Education & credentials')}
  </div>
  <div id="experience" aria-label="Professional experience" role="region">
    ${data.experience.map((job,i)=>`<a class="job" href="experience/#role-${i}"><span class="year">${esc(job.period)}</span><div><h3>${esc(job.role)}</h3><p>${esc(job.company)}</p></div></a>`).join('\n    ')}
  </div>
</section>
<section id="contact" class="contact"><div><h2>Let’s Work Together</h2><p>${esc(data.contact.message)}</p></div>${networks}</section>`);


function lead(title, description, label=''){
  return `<section class="detail-hero">${label?`<div class="mono">${esc(label)}</div>`:''}<h1>${esc(title)}</h1><p>${esc(description)}</p></section>`;
}
function index(slug,title,description,active,content){
  page(slug+'/',title,description,active,lead(title,description)+content);
}
index('projects','All projects','Four production-focused case studies spanning web applications, workforce management, Windows release engineering, and AI-assisted IT process automation.','work',`
<div class="pair">
  ${projects.map(p=>`<a class="card" href="${p.slug}/">
    <div class="art project-art"><img src="../${p.thumbnail}" alt="" loading="lazy"></div>
    <div class="copy"><div class="mono">${esc(p.status)}</div><h2>${esc(p.title)} <span class="circle">${icon('out')}</span></h2>
    <p>${esc(p.shortDescription)}</p>${tags(p.technologies.slice(0,4))}</div></a>`).join('\n  ')}
</div>
<div class="actions">${link('../ai-assisted/#case-studies','How I use AI in these projects')}</div>`);

function screenshot(p,i) {
  const src = '../../'+p.screenshots[i];
  return `<a href="${src}" data-pv-screenshot><img src="${src}" alt="${esc(p.screenshotLabels[i])}" loading="lazy"></a>`;
}
projects.forEach((p,i)=>{
  const next = projects[(i+1)%projects.length], prev = projects[(i+projects.length-1)%projects.length];
  const multi = p.screenshots.length>1;
  page('projects/'+p.slug+'/',p.title+' Case Study',p.shortDescription,'work',`
<section class="detail-hero case-head">
  <div>
    <div class="mono">${esc(p.category)} · ${esc(p.status)}</div>
    <h1>${esc(p.title)}</h1><p>${esc(p.fullDescription)}</p>
    ${tags(p.technologies)}
    <div class="actions"><a class="btn primary" href="#project-demo">Watch demo</a>${link('../','All projects')}</div>
  </div>
  ${screenshot(p,multi?3:0)}
</section>
<section class="outcome"><h2>Results</h2>${list(p.results)}</section>
<div class="pair">
  <section class="detail-card"><h2>The problem</h2><p>${esc(p.problem)}</p></section>
  <section class="detail-card"><h2>My role</h2><p>${esc(p.role)}</p></section>
</div>
${read(p.slug+'.html')}
<section class="detail-card"><h2>What I implemented</h2>${list(p.implemented)}
  <details><summary>Key features</summary>${list(p.features)}</details></section>
<section class="detail-card"><h2>Architecture</h2><p>${esc(p.architecture)}</p>
  <h3>Conceptual workflow</h3>
  ${p.diagram.map(d=>`<details><summary>${esc(d.title)}</summary><p>${esc(d.detail)}</p></details>`).join('\n  ')}
</section>
<div class="pair">
  <section class="detail-card"><h2>Automation</h2><p>${esc(p.automation)}</p></section>
  <section class="detail-card"><h2>Security</h2><p>${esc(p.security)}</p></section>
</div>
<section class="detail-card"><h2>How I validate changes</h2>
  <ol>${p.validation.map(v=>`<li><strong>${esc(v.title)}</strong><p>${esc(v.detail)}</p></li>`).join('\n  ')}</ol>
  ${link('../../ai-assisted/#case-studies','My responsibilities and AI assistance')}
</section>
${multi?`<section id="nx-real-screenshots-title" class="gallery">
  <h2>Nexus screenshots</h2><p>Select a redacted screenshot to enlarge it.</p>
  <div>${p.screenshots.map((src,j)=>`<figure>${screenshot(p,j)}<figcaption>${esc(p.screenshotLabels[j])}</figcaption></figure>`).join('\n  ')}</div>
</section>`:''}
<nav aria-label="Project navigation" class="project-nav">
  <a href="../${prev.slug}/">Previous project<strong>${esc(prev.title)}</strong></a>
  <a href="../${next.slug}/">Next project<strong>${esc(next.title)}</strong></a>
</nav>`,p.thumbnail);
});
index('skills','Skills & tools','A practical toolset for production infrastructure, release engineering, scripting, API integrations, monitoring and AI automation.','work',`
<div class="pair">${data.expertise.map(x=>`<article class="detail-card" id="${x.id}"><h2>${esc(x.title)}</h2><p>${esc(x.description)}</p></article>`).join('\n')}</div>
<section class="stack"><h2>Technical toolkit</h2>
${data.skills.map(s=>`<article><h3>${esc(s.title)}</h3>${tags(s.items)}</article>`).join('\n')}
<article><h3>Additional tools</h3>${tags(['AnyDesk','Acronis','ChatGPT'])}</article>
</section>
${link('../ai-assisted/','AI-assisted engineering')}`);
index('experience','Professional experience','Production infrastructure, application deployment, IT automation, support and measurable operational outcomes.','experience',
  data.experience.map((job,i)=>`<article class="detail-card" id="role-${i}">
    <div class="mono">${esc(job.period)}</div>
    <h2>${esc(job.role)}</h2><p>${esc([job.company,job.location].filter(Boolean).join(' · '))}</p>
    ${list(job.bullets)}${tags(job.technologies)}
  </article>`).join('\n'));
index('about','About me',data.about.intro,'about',`
<section class="detail-card"><h2>Background</h2>${data.about.body.map(t=>`<p>${esc(t)}</p>`).join('\n')}
  <div class="actions">${link('../experience/','Work experience')}${link('../ai-assisted/','How I use AI')}</div>
</section>
<section class="detail-card"><h2>How I work</h2>${list(data.about.focus)}</section>
<section id="education" class="detail-card"><h2>Education</h2>
  ${data.education.map(e=>`<h3>${esc(e.program)}</h3><p>${esc(e.school)} · ${esc(e.period)}</p><p>${esc(e.description)}</p>`).join('')}
  <div class="actions">${link('../certifications/','Certifications & training')}</div>
</section>
<section class="demo"><h2>Infrastructure overview</h2>
  <video aria-label="Overview of infrastructure work" controls playsinline preload="none" poster="../assets/videos/infrastructure-hero-poster.webp" src="../assets/videos/infrastructure-hero.mp4"></video>
  <p>This 12-second illustration covers Linux hosting, Git-based releases, monitoring, and recovery.</p>
</section>`);
index('certifications','Certifications & training','Documented professional learning, technical training and credentials. Where available, verification references are provided directly from the issuing platform.','about',`
<div class="pair">
${data.certifications.map(c=>`<article class="detail-card">
  <h2>${esc(c.title)}</h2><p>${esc(c.issuer)} · ${esc(c.issued)}</p>
  ${c.credentialId?`<p>Certificate code &nbsp; ${esc(c.credentialId)}</p>`:''}
  <div class="actions">${link(c.verify||'mailto:tesdaonlineprogram@tesda.gov.ph',c.verify?'View credential':'Request TESDA verification','out')}</div>
</article>`).join('\n')}
</div>`);
index('contact','Let’s discuss infrastructure and DevOps.',data.contact.message,'contact',`
${networks}
<section class="detail-card"><h2>${esc(profile.location)}</h2><p>Available for suitable remote or location-compatible opportunities.</p>
<div class="actions">${link('../resume.html','View résumé')}<a class="btn" download href="../${profile.cv}">Download PDF</a>
${link('https://v2.onlinejobs.ph/jobseekers/info/5203699','OnlineJobs.ph','out')}${link(data.contact.indeedAccountUrl,'Indeed','out')}</div></section>`);
page('ai-assisted/','AI-assisted engineering','How I use AI in development and how I review, test, and deploy changes.','work',read('ai.html'));
page('404.html','Page not found','This page could not be found.','',lead('Page not found','The page may have moved.')+link('/','Return home'));
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagePaths.map(route=>`  <url><loc>${site.baseUrl+route}</loc></url>`).join('\n')}
</urlset>
`);

