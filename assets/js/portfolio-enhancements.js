/* Portfolio interactive enhancements. No third-party runtime dependencies. */
(() => {
  'use strict';
  const root=document.documentElement, body=document.body, data=window.portfolioData;
  if(!data) return;
  const $=(q,el=document)=>el.querySelector(q);
  const $$=(q,el=document)=>Array.from(el.querySelectorAll(q));
  const base=body.dataset.base||'';
  const href=path=>new URL(base+path,document.baseURI).href;
  const create=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
  const btn=(label,text,cls='pv-control')=>{const el=create('button',cls,text);el.type='button';el.setAttribute('aria-label',label);return el;};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const top=$('.top-actions');
  const themeKey='pv-portfolio-appearance';
  function applyTheme(dark){
    root.dataset.appearance=dark?'dark':'light';
    $('meta[name="theme-color"]')?.setAttribute('content',dark?'#101a2b':'#f4f7fb');
    const theme=$('[data-pv-theme]');
    if(theme){theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.title=theme.getAttribute('aria-label');}
  }
  let dark=false;try{dark=localStorage.getItem(themeKey)==='dark';}catch{}
  if(top){
    const theme=btn('Switch to dark mode','☾','pv-control pv-theme-toggle');
    theme.dataset.pvTheme='';top.prepend(theme);
    theme.addEventListener('click',()=>{dark=!dark;applyTheme(dark);try{localStorage.setItem(themeKey,dark?'dark':'light');}catch{}});
  }
  applyTheme(dark);

  // Search the actual static data and all portfolio routes; no external calls.
  if(top){
    const pages=[['Home','','Introduction'],['About','about/','Background and credentials'],['Projects','projects/','Case studies'],['Experience','experience/','Professional timeline'],['Skills & Tools','skills/','Technical capabilities'],['AI Engineering','ai-assisted/','AI-assisted engineering'],['Contact','contact/','Contact information'],['Résumé','resume.html','Professional résumé']];
    const entries=pages.map(([name,path,description])=>({name,path,description,kind:'Page',key:name+' '+description}));
    for(const p of data.projects||[])entries.push({name:p.title,path:'projects/'+p.slug+'/',description:p.category,kind:'Project',key:[p.title,p.category,p.shortDescription,...(p.technologies||[])].join(' ')});
    for(const s of data.skills||[])entries.push({name:s.title,path:'skills/',description:s.description,kind:'Skill group',key:[s.title,s.description,...(s.items||[])].join(' ')});
    for(const t of window.portfolioToolset||[])entries.push({name:t.name,path:'skills/',description:'Technology and tools',kind:'Tool',key:t.name});
    let input=$('[data-search]',top);
    if(!input){input=create('input','search');input.type='search';input.placeholder='Search portfolio…';input.setAttribute('aria-label','Search portfolio');}
    const wrap=create('div','pv-search-wrap');
    if(input.parentNode)input.replaceWith(wrap);else top.prepend(wrap);
    wrap.append(input);
    input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-expanded','false');input.setAttribute('aria-controls','pv-search-results');input.autocomplete='off';
    const toggle=btn('Open portfolio search','⌕','pv-control pv-search-toggle');wrap.prepend(toggle);
    const popup=create('div','pv-search-results');popup.id='pv-search-results';popup.setAttribute('role','listbox');popup.hidden=true;wrap.append(popup);
    let matches=[],selected=-1;
    const close=()=>{popup.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');selected=-1;wrap.classList.remove('pv-search-open');};
    function mark(i){selected=i;$$('[role="option"]',popup).forEach((el,n)=>el.setAttribute('aria-selected',String(n===i)));if(i>=0){input.setAttribute('aria-activedescendant','pv-search-'+i);$('#pv-search-'+i,popup)?.scrollIntoView({block:'nearest'});}else input.removeAttribute('aria-activedescendant');}
    function render(){
      const q=input.value.trim().toLowerCase();popup.replaceChildren();selected=-1;input.removeAttribute('aria-activedescendant');
      if(!q){popup.hidden=true;input.setAttribute('aria-expanded','false');return;}
      const terms=q.split(/\s+/);
      matches=entries.filter(e=>terms.every(t=>e.key.toLowerCase().includes(t))).sort((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q))).slice(0,8);
      if(!matches.length){popup.append(create('p','pv-no-results','No matching portfolio entries.'));}else matches.forEach((e,i)=>{
        const link=create('a','pv-search-result');link.href=href(e.path);link.id='pv-search-'+i;link.setAttribute('role','option');link.setAttribute('aria-selected','false');link.tabIndex=-1;
        link.append(create('strong','',e.name),create('span','pv-result-kind',e.kind));popup.append(link);
      });
      popup.hidden=false;input.setAttribute('aria-expanded','true');
    }
    toggle.addEventListener('click',()=>{if(wrap.classList.contains('pv-search-open')){close();toggle.focus();}else{wrap.classList.add('pv-search-open');input.focus();render();}});
    input.addEventListener('input',render);input.addEventListener('focus',render);
    input.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();close();return;}
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!matches.length)return;mark(selected<0?(e.key==='ArrowDown'?0:matches.length-1):(selected+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length);return;}
      if(e.key==='Enter'&&input.value.trim()){e.preventDefault();e.stopImmediatePropagation();if(matches.length)location.href=href(matches[Math.max(0,selected)].path);}
    },true);
    document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close();});
    wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget))close();});
  }

  // Native, keyboard-accessible expandable experience history.
  $$('[data-experience] article').forEach((article,i)=>{
    const list=$('ul',article),chips=$('.chips',article);if(!list)return;
    const details=create('details','pv-experience-details');details.open=i===0;
    const summary=create('summary','','Responsibilities & technologies');details.append(summary,list);
    if(chips)details.append(chips);article.append(details);
  });

  // The five existing decorative network nodes respond to pointer interaction.
  const network=$('.hero-network');
  if(network){
    const tiles=$$('.network-tile',network),paths=$$('.network-flow path',network);
    tiles.forEach((tile,i)=>{
      tile.addEventListener('pointerenter',()=>{network.classList.add('pv-network-active');tile.classList.add('pv-tile-active');paths.forEach((p,n)=>p.classList.toggle('pv-path-active',i===4||i===n));});
      tile.addEventListener('pointerleave',()=>{network.classList.remove('pv-network-active');tile.classList.remove('pv-tile-active');paths.forEach(p=>p.classList.remove('pv-path-active'));});
    });
  }

  // Existing sanitized screenshots, selected by real labels, with manual navigation.
  const mount=$('[data-home-projects-showcase]');
  const project=(data.projects||[]).find(p=>p.slug==='primeview-nexus');
  if(mount&&project?.screenshots?.length){
    const image=$('.home-projects-showcase__media img',mount),browser=$('.home-projects-showcase__browser',mount),copy=$('.home-projects-showcase__copy',mount);
    if(image&&browser&&copy){
      const labels=project.screenshotLabels||[];
      const desired=[11,6,3,9,14,15].filter(i=>project.screenshots[i]);
      if(desired.length){
        let current=0;
        const carousel=create('div','pv-showcase-controls');carousel.setAttribute('aria-label','Choose Nexus module');
        const choices=create('div','pv-module-list');choices.setAttribute('aria-label','Select a screenshot');
        const status=create('div','pv-module-status');status.setAttribute('aria-live','polite');
        const previous=btn('Previous module','←'),next=btn('Next module','→'),expand=btn('Enlarge current screenshot','↗');
        const actions=create('div','pv-module-actions');actions.append(previous,status,next,expand);
        carousel.append(choices,actions);copy.append(carousel);
        const dialog=create('dialog','pv-lightbox');dialog.setAttribute('aria-label','Enlarged Nexus screenshot');
        const head=create('div','pv-lightbox-head');const caption=create('strong','');const closeButton=btn('Close enlarged screenshot','×');
        head.append(caption,closeButton);
        const large=create('img','pv-lightbox-img');large.decoding='async';
        const controls=create('div','pv-lightbox-nav');const prevLarge=btn('Previous screenshot','←'),nextLarge=btn('Next screenshot','→');controls.append(prevLarge,nextLarge);
        dialog.append(head,large,controls);body.append(dialog);
        const optionButtons=desired.map((idx,n)=>{const b=btn('Show '+labels[idx],labels[idx]||'Screenshot '+(idx+1),'pv-module-button');b.addEventListener('click',()=>show(n));choices.append(b);return b;});
        function show(n){
          current=(n+desired.length)%desired.length;const idx=desired[current],name=labels[idx]||'Nexus screenshot';
          const src=href(project.screenshots[idx]);image.src=src;image.alt=name+' — redacted Nexus screenshot';
          status.textContent=(current+1)+' / '+desired.length;
          optionButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
          browser.setAttribute('aria-label','Enlarge '+name+' screenshot');
          if(!reduced.matches&&image.animate)image.animate([{opacity:.45},{opacity:1}],{duration:250,easing:'ease-out'});
          if(dialog.open){large.src=src;large.alt=image.alt;caption.textContent=name;}
        }
        let lastFocus=null;
        function open(){if(!dialog.showModal)return;lastFocus=document.activeElement;const idx=desired[current];large.src=href(project.screenshots[idx]);large.alt=image.alt;caption.textContent=labels[idx]||'Nexus screenshot';dialog.showModal();closeButton.focus();}
        closeButton.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
        dialog.addEventListener('close',()=>{if(lastFocus?.isConnected)lastFocus.focus();});
        dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));}});
        previous.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));prevLarge.addEventListener('click',()=>show(current-1));nextLarge.addEventListener('click',()=>show(current+1));expand.addEventListener('click',open);
        browser.addEventListener('click',e=>{if(Date.now()<swipeUntil){e.preventDefault();return;}if(dialog.showModal&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();open();}});
        let startX=null, swipeUntil=0;browser.addEventListener('touchstart',e=>{startX=e.touches[0]?.clientX;},{passive:true});browser.addEventListener('touchend',e=>{if(startX===null)return;const dx=(e.changedTouches[0]?.clientX||startX)-startX;startX=null;if(Math.abs(dx)>55){swipeUntil=Date.now()+400;show(current+(dx<0?1:-1));}},{passive:true});
        const view=$('[data-home-project-viewport]',mount);view?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopImmediatePropagation();show(current+(e.key==='ArrowLeft'?-1:1));}},true);
        show(0);
      }
    }
  }

  // Local brand artwork with existing generic icons as fallback.
  const brands={'Linux':'linux','cPanel / WHM':'cpanel','WordPress':'wordpress','Cloudflare':'cloudflare','GitHub':'github','AnyDesk':'anydesk','Bash':'gnubash','Bitdefender':'bitdefender','Tailscale':'tailscale','n8n':'n8n','PostgreSQL':'postgresql'};
  const upgradeLogos=()=>{
    $$('.tool-chip,.tool-tile').forEach(tile=>{
      const name=tile.querySelector('.tool-chip > span:last-child, strong')?.textContent.trim()||tile.textContent.trim();
      const slug=Object.hasOwn(brands,name)?brands[name]:null;if(!slug||tile.querySelector('.pv-brand-logo'))return;
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','pv-brand-logo');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
      const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href',href('assets/images/technology-logos.svg')+'#'+slug);svg.append(use);
      const old=$('.ph-icon',tile);if(old)old.replaceWith(svg);
    });
  };
  upgradeLogos();
  const tools=$('[data-tools-marquee]');if(tools)new MutationObserver(upgradeLogos).observe(tools,{childList:true,subtree:true});

  // Show a loading indicator only while a real same-origin navigation is underway.
  const loading=create('div','pv-navigation-progress');loading.setAttribute('aria-hidden','true');body.append(loading);
  document.addEventListener('click',e=>{
    const link=e.target.closest?.('a[href]');if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||link.target==='_blank'||link.hasAttribute('download'))return;
    const dest=new URL(link.href,location.href);if(dest.origin===location.origin&&dest.pathname!==location.pathname&&/\/$|\.html$/.test(dest.pathname)){loading.classList.add('pv-loading');setTimeout(()=>loading.classList.remove('pv-loading'),5000);}
  });
  window.addEventListener('pageshow',()=>loading.classList.remove('pv-loading'));
})();