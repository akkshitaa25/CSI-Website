/* CSI enhancement layer: scroll progress, Ctrl/Cmd+K palette, pointer spotlight, magnetic buttons, count-up, link prefetch. */
(function(){'use strict';
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e;}
var body=document.body;
// Mobile nav toggle on pages that don't load about.js
var navBind=document.getElementById('nav-toggle'),navEl=document.getElementById('primary-nav');if(navBind&&navEl&&!document.querySelector('script[src*="about.js"]')){navBind.addEventListener('click',function(){var o=navBind.getAttribute('aria-expanded')!=='true';navBind.setAttribute('aria-expanded',String(o));navEl.classList.toggle('is-open',o);});}
// Skip link + main landmark target
var main=document.querySelector('main');if(main){if(!main.id)main.id='window-stage';main.setAttribute('tabindex','-1');var sk=el('a','csi-skip','Skip to content');sk.href='#'+main.id;body.insertBefore(sk,body.firstChild);}
// Scroll progress (works for window or any inner scroll container)
var bar=el('div','csi-progress');bar.setAttribute('aria-hidden','true');body.appendChild(bar);
document.addEventListener('scroll',function(e){var t=e.target===document?document.scrollingElement:e.target;if(!t||!t.scrollHeight)return;var max=t.scrollHeight-t.clientHeight;if(max>40)bar.style.transform='scaleX('+Math.min(1,t.scrollTop/max)+')';},true);
// Pointer spotlight
if(fine&&!reduced){var sp=el('div','csi-spot');sp.setAttribute('aria-hidden','true');body.appendChild(sp);var px=0,py=0,raf=0;addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;sp.classList.add('on');if(!raf)raf=requestAnimationFrame(function(){sp.style.transform='translate('+px+'px,'+py+'px)';raf=0;});},{passive:true});document.addEventListener('pointerleave',function(){sp.classList.remove('on');});}
// Magnetic buttons (very subtle)
if(fine&&!reduced){document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.12)+'px '+((e.clientY-r.top-r.height/2)*.18)+'px';});b.addEventListener('pointerleave',function(){b.style.translate='';});});}
// Count-up for any [data-count] (e.g. <span data-count="120" data-suffix="+">0</span>)
var counters=document.querySelectorAll('[data-count]');if(counters.length&&'IntersectionObserver'in window){var co=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;co.unobserve(en.target);var n=en.target,end=+n.dataset.count,suf=n.dataset.suffix||'',t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400),v=Math.round(end*(1-Math.pow(1-p,3)));n.textContent=v+suf;if(p<1&&!reduced)requestAnimationFrame(f);else n.textContent=end+suf;})(t0);});},{threshold:.4});counters.forEach(function(c){co.observe(c);});}
// Prefetch internal pages on hover/focus for instant navigation
var seen={};function pf(a){var h=a.getAttribute('href');if(!h||seen[h]||!/^[\w-]+\.html$/.test(h))return;seen[h]=1;var l=el('link');l.rel='prefetch';l.href=h;document.head.appendChild(l);}
document.addEventListener('pointerover',function(e){var a=e.target.closest&&e.target.closest('a');if(a)pf(a);},{passive:true});
// Command palette
var pages=[['Home','index.html','G H'],['About','about.html','G A'],['Team','team.html','G T'],['Events','events.html','G E'],['Projects','projects.html','G P'],['Gallery','gallery.html','G G'],['Contact','contact.html','G C']];
var pal=el('div','csi-pal'),box=el('div','csi-pal-box'),inp=el('input'),list=el('ul','csi-pal-list'),hint=el('div','csi-pal-hint','↑ ↓ to move · Enter to open · Esc to close');
inp.type='text';inp.placeholder='Jump to a page…';inp.setAttribute('aria-label','Jump to a page');pal.setAttribute('role','dialog');pal.setAttribute('aria-modal','true');pal.setAttribute('aria-label','Quick navigation');
box.appendChild(inp);box.appendChild(list);box.appendChild(hint);pal.appendChild(box);body.appendChild(pal);
var sel=0,shown=[];
function render(){var q=inp.value.trim().toLowerCase();shown=pages.filter(function(p){return p[0].toLowerCase().indexOf(q)>-1;});if(sel>=shown.length)sel=0;list.innerHTML='';shown.forEach(function(p,i){var li=el('li'),a=el('a',i===sel?'sel':'',p[0]+'<small>'+p[2]+'</small>');a.href=p[1];li.appendChild(a);list.appendChild(li);});}
function open(){pal.classList.add('open');inp.value='';sel=0;render();inp.focus();}
function close(){pal.classList.remove('open');}
inp.addEventListener('input',function(){sel=0;render();});
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=(sel+1)%Math.max(1,shown.length);render();e.preventDefault();}else if(e.key==='ArrowUp'){sel=(sel-1+shown.length)%Math.max(1,shown.length);render();e.preventDefault();}else if(e.key==='Enter'&&shown[sel]){location.href=shown[sel][1];}});
pal.addEventListener('click',function(e){if(e.target===pal)close();});
var hd=document.querySelector('.header-inner'),kb=el('button','csi-kbd','<span>Search</span><kbd>Ctrl K</kbd>');kb.type='button';kb.setAttribute('aria-label','Open quick navigation');kb.addEventListener('click',open);if(hd)hd.appendChild(kb);
var gKey=0;
document.addEventListener('keydown',function(e){var typing=/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))||e.target.isContentEditable;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('open')?close():open();return;}
 if(e.key==='Escape'){close();return;}
 if(typing||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'){e.preventDefault();open();return;}
 if(e.key.toLowerCase()==='g'){gKey=Date.now();return;}
 if(Date.now()-gKey<900){var m={h:0,a:1,t:2,e:3,p:4,g:5,c:6}[e.key.toLowerCase()];if(m!==undefined)location.href=pages[m][1];gKey=0;}
});
})();
