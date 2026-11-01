// Progressive enhancement of static markup emitted from the actual Nav component.
// No network calls; no React mount and no duplicate header/footer.
(()=>{
 const nav=document.querySelector('[data-muna-shell="header"]');if(!nav)return;
 const burger=nav.querySelector('.burger-btn'),drawer=nav.querySelector('.mobile-drawer');
 if(!burger||!drawer)return;
 let previousOverflow='',previousFocus=null,open=false;
 burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-controls','muna-mobile-drawer');
 drawer.id='muna-mobile-drawer';drawer.setAttribute('aria-hidden','true');drawer.inert=true;
 const setOpen=value=>{
  if(value===open)return;open=value;
  burger.classList.toggle('open',open);drawer.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',burger.dataset[open?'closeLabel':'openLabel']);drawer.setAttribute('aria-hidden',String(!open));drawer.setAttribute('aria-modal',String(open));drawer.inert=!open;
  if(open){previousOverflow=document.body.style.overflow;previousFocus=document.activeElement;document.body.style.overflow='hidden';drawer.querySelector('a')?.focus();}
  else {document.body.style.overflow=previousOverflow;(previousFocus||burger).focus();}
 };
 burger.addEventListener('click',()=>setOpen(!open));
 drawer.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
 document.addEventListener('keydown',e=>{
  if(!open)return;
  if(e.key==='Escape'){e.preventDefault();setOpen(false);return;}
  if(e.key!=='Tab')return;
  const stops=[burger,...drawer.querySelectorAll('a[href],button:not([disabled])')];
  const index=stops.indexOf(document.activeElement);
  if(e.shiftKey&&(index<=0)){e.preventDefault();stops.at(-1).focus();}
  else if(!e.shiftKey&&(index===stops.length-1||index<0)){e.preventDefault();burger.focus();}
 });
 window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)setOpen(false);});
})();
