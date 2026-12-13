/* CSI motion enhancements. All effects are progressive and preserve page content. */
(function(){
  'use strict';
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Lightweight perspective-projected 3D circuit core, independent from the CSI emblem.
  var canvas=document.getElementById('csi-core-canvas');
  if(canvas&&!reduce){
    var ctx=canvas.getContext('2d'); if(ctx){
      var w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.7),points=[],edges=[],rx=0,ry=0,targetX=0,targetY=0,scrollMix=0,frame=0;
      // Three nested polyhedral circuit frames + cross-links form one coherent 3D object.
      var rings=[{r:1,z:-.48,n:10,phase:0},{r:.76,z:0,n:10,phase:.18},{r:1,z:.48,n:10,phase:.09}];
      rings.forEach(function(r,ri){for(var i=0;i<r.n;i++){var a=(i/r.n)*Math.PI*2+r.phase;points.push({x:Math.cos(a)*r.r,y:Math.sin(a)*r.r,z:r.z,ring:ri,index:i});}});
      rings.forEach(function(r,ri){for(var i=0;i<r.n;i++){var base=ri*r.n;edges.push([base+i,base+(i+1)%r.n,0]);if(ri<2)edges.push([base+i,(ri+1)*r.n+i,1]);if(ri===0&&i%2===0)edges.push([base+i,2*r.n+(i+5)%r.n,2]);}});
      // Inner circuit paths and a luminous central processor.
      var innerStart=points.length;for(var j=0;j<8;j++){var a=j*Math.PI/4;points.push({x:Math.cos(a)*.38,y:Math.sin(a)*.38,z:(j%2?-.16:.16),ring:3,index:j});edges.push([innerStart+j,innerStart+(j+1)%8,1]);edges.push([innerStart+j,Math.floor(j*10/8),2]);}
      function resize(){var r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
      resize();window.addEventListener('resize',resize,{passive:true});
      var host=canvas.parentElement;
      host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();targetY=((e.clientX-r.left)/r.width-.5)*.9;targetX=-((e.clientY-r.top)/r.height-.5)*.7;},{passive:true});
      host.addEventListener('pointerleave',function(){targetX=0;targetY=0;},{passive:true});
      var scroller=document.querySelector('.hero-scroll-area');if(scroller)scroller.addEventListener('scroll',function(){scrollMix=Math.min(1,scroller.scrollTop/Math.max(1,scroller.clientHeight*.65));},{passive:true});
      function project(p,angle){var x=p.x,y=p.y,z=p.z;var cy=Math.cos(ry+angle),sy=Math.sin(ry+angle),cx=Math.cos(rx+scrollMix*.45),sx=Math.sin(rx+scrollMix*.45);var x1=x*cy-z*sy,z1=x*sy+z*cy;var y1=y*cx-z1*sx,z2=y*sx+z1*cx;var depth=3.25-z2;var scale=Math.min(w,h)*.34/depth;return{x:w*.5+x1*scale,y:h*.49+y1*scale,z:z2,scale:scale};}
      function draw(){frame++;rx+=(targetX-rx)*.045;ry+=(targetY-ry)*.045;ctx.clearRect(0,0,w,h);var t=frame*.006;var projected=points.map(function(p){return project(p,t);});
        // Soft radial aura
        var glow=ctx.createRadialGradient(w*.5,h*.48,2,w*.5,h*.48,Math.min(w,h)*.43);glow.addColorStop(0,'rgba(30,210,231,.12)');glow.addColorStop(.55,'rgba(26,130,205,.055)');glow.addColorStop(1,'rgba(3,8,20,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
        edges.forEach(function(e){var a=projected[e[0]],b=projected[e[1]],alpha=e[2]===0?.25:e[2]===1?.48:.28;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineWidth=e[2]===1?1.15:.8;ctx.strokeStyle=e[2]===1?'rgba(74,226,229,'+alpha+')':'rgba(94,166,255,'+alpha+')';ctx.shadowBlur=e[2]===1?9:4;ctx.shadowColor=e[2]===1?'#35e5df':'#4c9dff';ctx.stroke();});ctx.shadowBlur=0;
        projected.forEach(function(p,i){var q=points[i],rad=q.ring===3?2.1:1.55;ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.fillStyle=q.ring===3?'#b9ffff':'#73dff0';ctx.shadowBlur=10;ctx.shadowColor='#45dce9';ctx.fill();});ctx.shadowBlur=0;
        // Processor core with a subtle rotating square outline
        ctx.save();ctx.translate(w*.5,h*.49);ctx.rotate(t*.65+scrollMix*.7);var size=Math.min(w,h)*.105;ctx.strokeStyle='rgba(150,245,255,.72)';ctx.lineWidth=1.2;ctx.shadowBlur=18;ctx.shadowColor='#26dce5';ctx.strokeRect(-size/2,-size/2,size,size);ctx.rotate(Math.PI/4);ctx.strokeStyle='rgba(85,153,255,.62)';ctx.strokeRect(-size*.37,-size*.37,size*.74,size*.74);ctx.restore();ctx.shadowBlur=0;
        if(!document.hidden)requestAnimationFrame(draw);
      }draw();document.addEventListener('visibilitychange',function(){if(!document.hidden){cancelAnimationFrame(0);requestAnimationFrame(draw);}});
    }
  }
  // Progressive reveal: only existing content elements are animated.
  var reveal=document.querySelectorAll('.panel-header,.about-bento-row,.card-grid .tech-card,.events-layout,.csi-unified-footer');
  if('IntersectionObserver'in window&&!reduce){var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('csi-motion-visible');io.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -35px 0px'});reveal.forEach(function(el){el.classList.add('csi-motion-reveal');io.observe(el);});}
  // Subtle 3D tilt on existing About and Events cards.
  if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('[data-tilt-card],.card-grid .tech-card').forEach(function(card){card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;var rx=(.5-py)*5,ry=(px-.5)*6;card.classList.add('is-tilting');card.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-3px)';card.style.setProperty('--pointer-x',(px*100)+'%');card.style.setProperty('--pointer-y',(py*100)+'%');},{passive:true});card.addEventListener('pointerleave',function(){card.classList.remove('is-tilting');card.style.transform='';},{passive:true});});}
  // Count the real event metrics when they enter view; values remain unchanged.
  var counters=document.querySelectorAll('[data-count]');
  function countUp(el){if(el.dataset.counted)return;el.dataset.counted='1';var end=Number(el.dataset.count)||0,suffix=el.dataset.suffix||'',start=performance.now(),duration=950;function tick(now){var p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3);el.textContent=Math.round(end*ease)+suffix;if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);}
  if(counters.length&&'IntersectionObserver'in window&&!reduce){var co=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){countUp(e.target);co.unobserve(e.target);}});},{threshold:.6});counters.forEach(function(el){co.observe(el);});}
})();
