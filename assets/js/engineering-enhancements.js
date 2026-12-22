(() => {
  'use strict';
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const links = [...document.querySelectorAll('[data-pv-screenshot]')];
  if (!links.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'pv-image-dialog';
  dialog.setAttribute('aria-labelledby','pv-image-title');
  dialog.innerHTML = '<div class="pv-image-toolbar"><strong id="pv-image-title">Actual project screenshot</strong><button type="button" data-zoom aria-pressed="false">Zoom in</button><a data-source target="_blank" rel="noopener">Open full size</a><button type="button" data-close>Close</button></div><div class="pv-image-scroll" tabindex="0" aria-label="Screenshot; scroll when zoomed"><img alt=""></div>';
  document.body.append(dialog);
  const image=dialog.querySelector('img'), scroll=dialog.querySelector('.pv-image-scroll'), zoom=dialog.querySelector('[data-zoom]'), close=dialog.querySelector('[data-close]');
  let last;
  function setZoom(expanded){scroll.classList.toggle('is-zoomed',expanded);zoom.setAttribute('aria-pressed',String(expanded));zoom.textContent=expanded?'Fit image':'Zoom in';scroll.scrollTo(0,0);}
  for(const link of links)link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
    event.preventDefault();last=link;setZoom(false);
    image.src=link.href;image.alt=link.querySelector('img')?.alt||'Actual project screenshot';
    dialog.querySelector('[data-source]').href=link.href;
    dialog.showModal();close.focus();
  });
  zoom.addEventListener('click',()=>setZoom(zoom.getAttribute('aria-pressed')!=='true'));
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>last?.focus());
})();
