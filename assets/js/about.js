/* CSI VIT Chennai — About page interactions */
(function () {
  'use strict';
  var CSI_LOGO_URI = "data:image/webp;base64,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";
  var favicon = document.getElementById('csi-favicon');
  if (favicon) favicon.href = CSI_LOGO_URI;
  document.querySelectorAll('img[data-csi-logo]').forEach(function (img) { img.src = CSI_LOGO_URI; });

  var body = document.body;
  var header = document.getElementById('site-header');
  var nav = document.getElementById('primary-nav');
  var toggle = document.getElementById('nav-toggle');
  var glow = document.getElementById('about-page-glow');
  var canvas = document.getElementById('tech-bg-canvas');
  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      body.classList.toggle('nav-open', open);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        body.classList.remove('nav-open');
      });
    });
  }

  // Small perspective tilt on the new ecosystem cards; content remains fully readable.
  if (!reduced && window.innerWidth > 760) {
    document.querySelectorAll('.pathway-card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var r = card.getBoundingClientRect();
        var x = (event.clientX - r.left) / r.width - .5;
        var y = (event.clientY - r.top) / r.height - .5;
        card.style.transform = 'perspective(800px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 6) + 'deg) translateY(-3px)';
      }, { passive: true });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; }, { passive: true });
    });
  }

  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  document.addEventListener('pointermove', function (event) {
    if (glow && !reduced) { glow.style.left = event.clientX + 'px'; glow.style.top = event.clientY + 'px'; }
    var card = event.target.closest && event.target.closest('.tech-card');
    if (card) { var r = card.getBoundingClientRect(); card.style.setProperty('--mx', (event.clientX-r.left)+'px'); card.style.setProperty('--my', (event.clientY-r.top)+'px'); }
  }, { passive: true });

  // Progressive reveal: subtle, one-time entrances as cards enter view.
  // Falls back to fully visible content if IntersectionObserver is unavailable.
  if (!reduced && 'IntersectionObserver' in window) {
    var revealTargets = document.querySelectorAll(
      '.tech-card, .event-feature-card, .upcoming-card, .circuit-node'
    );
    revealTargets.forEach(function (el, index) {
      el.classList.add('csi-reveal-pending');
      el.style.setProperty('--csi-reveal-delay', Math.min(index % 4, 3) * 65 + 'ms');
    });
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('csi-revealed');
          entry.target.classList.remove('csi-reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  }

  // Soft liquid-glass transition before following another page link.
  document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var veil = document.getElementById('transition-meniscus');
      if (veil && !reduced) { veil.classList.remove('sweep-next'); void veil.offsetWidth; veil.classList.add('sweep-next'); }
      body.classList.add('page-leaving');
      window.setTimeout(function () { window.location.href = href; }, reduced ? 0 : 390);
    });
  });

  // Lightweight animated constellation background, matching the chapter's ambient tech layer.
  if (ctx && canvas) {
    var points = [], width = 0, height = 0, raf = 0, last = 0;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 820 ? 1 : 1.35);
      width = canvas.clientWidth; height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width*dpr)); canvas.height = Math.max(1, Math.floor(height*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var count = window.innerWidth < 820 ? Math.min(26, Math.max(14, Math.floor(width*height/42000))) : Math.min(48, Math.max(22, Math.floor(width*height/30000)));
      points = Array.from({length:count}, function () { return {x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.13,vy:(Math.random()-.5)*.13,r:Math.random()*1.35+.45,p:Math.random()*Math.PI*2}; });
    }
    function draw(time) {
      if (document.hidden) { raf = 0; return; }
      if (time-last < 32 && !reduced) { raf = requestAnimationFrame(draw); return; } last = time;
      ctx.clearRect(0,0,width,height);
      for (var i=0;i<points.length;i++) {
        var a=points[i]; a.x+=a.vx; a.y+=a.vy; a.p+=.008;
        if(a.x<0||a.x>width)a.vx*=-1; if(a.y<0||a.y>height)a.vy*=-1;
        for(var j=i+1;j<points.length;j++) { var b=points[j], dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy); if(d<145) { ctx.strokeStyle='rgba(92,190,222,'+((1-d/145)*.13)+')'; ctx.lineWidth=.7; ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke(); } }
        ctx.fillStyle='rgba(142,220,239,'+(.26+Math.sin(a.p)*.12)+')'; ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill();
      }
      if (!reduced) raf=requestAnimationFrame(draw);
    }
    resize(); if (reduced) draw(0); else raf=requestAnimationFrame(draw);
    window.addEventListener('resize', resize, {passive:true});
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!reduced && !raf) { last = 0; raf = requestAnimationFrame(draw); } });
  }
  window.setTimeout(function () { body.classList.remove('page-enter'); }, reduced ? 0 : 1000);
})();
