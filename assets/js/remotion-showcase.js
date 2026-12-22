(() => {
  'use strict';
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const button=document.querySelector('[data-pv-flow-toggle]');
  const flow=document.querySelector('.pv-architecture');
  if(button&&flow){
    const reset=()=>{
      flow.classList.remove('is-flow-ready');
      flow.removeAttribute('data-flow-state');
      button.setAttribute('aria-pressed','false');
      button.textContent=motion.matches?'Animation disabled by reduced motion':'Play workflow animation';
      button.disabled=motion.matches;
    };
    reset();
    motion.addEventListener?.('change',reset);
    button.addEventListener('click',()=>{
      if(motion.matches)return;
      const playing=flow.dataset.flowState==='playing';
      flow.classList.add('is-flow-ready');
      flow.dataset.flowState=playing?'paused':'playing';
      button.setAttribute('aria-pressed',String(!playing));
      button.textContent=playing?'Resume workflow animation':'Pause workflow animation';
    });
  }
  // Keep the native controls and non-autoplay behavior; pause if switching away.
  const heroLink=document.querySelector('[data-pv-hero-demo]');
  const heroDialog=document.querySelector('#pv-hero-video-dialog');
  if(heroLink&&heroDialog&&typeof heroDialog.showModal==='function'){
    heroLink.setAttribute('aria-haspopup','dialog');
    heroLink.setAttribute('aria-controls',heroDialog.id);
    const heroVideo=heroDialog.querySelector('video');
    const close=heroDialog.querySelector('[data-pv-hero-close]');
    heroLink.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();heroDialog.showModal();close.focus();
    });
    close.addEventListener('click',()=>heroDialog.close());
    heroDialog.addEventListener('close',()=>{heroVideo.pause();heroLink.focus();});
    heroDialog.addEventListener('click',event=>{if(event.target===heroDialog){const r=heroDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)heroDialog.close()}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)heroVideo.pause()});
  }
  const video=document.querySelector('.pv-demo-video');
  if(video){
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&!video.paused)video.pause()});
  }
})();
