/* CSI VIT Chennai — homepage behavior */

/* ==========================================================================
   CSI VIT Chennai — Front Intro Realistic Liquid Ocean / Fluid-Glass Effect
   Strictly confined to #win-intro. Pauses automatically when switching away.
   Supports pointer, device tilt, WebGL fallback, and prefers-reduced-motion.
   ========================================================================== */

(function () {
  'use strict';
  // Shared CSI emblem used by the header, hero and favicon.
  var CSI_LOGO_URI = "data:image/webp;base64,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";
  var favicon = document.getElementById('csi-favicon');
  if (favicon) favicon.href = CSI_LOGO_URI;
  document.querySelectorAll('img[data-csi-logo]').forEach(function (img) {
    img.src = CSI_LOGO_URI;
  });


  var heroSection = document.getElementById('win-intro');
  var canvas = document.getElementById('hero-liquid-canvas');
  var stage = document.querySelector('.hero-liquid-stage');
  var fallbackSurface = document.getElementById('hero-fallback-surface');

  if (!heroSection || !canvas || !stage) return;

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reducedMotion = motionQuery.matches;

  var state = {
    targetPointerX: 0,
    targetPointerY: 0,
    pointerX: 0,
    pointerY: 0,
    lagPointerX: 0,
    lagPointerY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    tiltX: 0,
    tiltY: 0,
    pointerActive: 0,
    targetPointerActive: 0,
    isWindowActive: true,
    rafId: 0,
    startTime: performance.now(),
    elapsed: 3.2
  };

  function onPointerMove(e) {
    if (reducedMotion || !state.isWindowActive) return;
    var rect = heroSection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    var ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    state.targetPointerX = Math.max(-1, Math.min(1, nx));
    state.targetPointerY = Math.max(-1, Math.min(1, -ny));
    state.targetPointerActive = 1;
  }

  function onPointerLeave() {
    state.targetPointerActive = 0;
    state.targetPointerX = 0;
    state.targetPointerY = 0;
  }

  heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
  heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });

  function onDeviceOrientation(e) {
    if (reducedMotion || !state.isWindowActive) return;
    if (e.gamma === null || e.beta === null) return;

    var gamma = Math.max(-35, Math.min(35, e.gamma));
    var beta = Math.max(-35, Math.min(35, e.beta - 42));
    state.targetTiltX = gamma / 35;
    state.targetTiltY = beta / 35;
  }

  function setupDeviceTilt() {
    if (reducedMotion || !('DeviceOrientationEvent' in window)) return;
    if (typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    }
  }

  var gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    powerPreference: 'default'
  }) || canvas.getContext('experimental-webgl');

  var VERTEX_SHADER = [
    'attribute vec2 aPosition;',
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = aPosition * 0.5 + 0.5;',
    '  gl_Position = vec4(aPosition, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAGMENT_SHADER = [
    'precision highp float;',
    'varying vec2 vUv;',
    'uniform vec2 uResolution;',
    'uniform float uTime;',
    'uniform vec2 uPointer;',
    'uniform vec2 uPointerLag;',
    'uniform vec2 uTilt;',
    'uniform float uPointerActive;',
    '',
    'float hash(vec2 p) {',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    '',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i);',
    '  float b = hash(i + vec2(1.0, 0.0));',
    '  float c = hash(i + vec2(0.0, 1.0));',
    '  float d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float amp = 0.5;',
    '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 4; i++) {',
    '    v += amp * noise(p);',
    '    p = rot * p * 2.03 + vec2(1.7, 9.2);',
    '    amp *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    'float waveOctave(vec2 p, vec2 dir, float freq, float speed, float t) {',
    '  float phase = dot(p, dir) * freq + t * speed;',
    '  return pow(sin(phase) * 0.5 + 0.5, 1.65);',
    '}',
    '',
    'float oceanHeight(vec2 p, float t, vec2 pointerUv) {',
    '  vec2 warp = vec2(',
    '    fbm(p * 0.55 + vec2(t * 0.08, -t * 0.06)),',
    '    fbm(p * 0.55 + vec2(-t * 0.07, t * 0.09) + vec2(4.1, 2.7))',
    '  );',
    '  vec2 wp = p + (warp - 0.5) * 0.85;',
    '',
    '  float h = 0.0;',
    '  h += waveOctave(wp, normalize(vec2(0.82, 0.57)), 1.35, 0.62, t) * 0.34;',
    '  h += waveOctave(wp, normalize(vec2(-0.64, 0.77)), 2.05, -0.52, t) * 0.24;',
    '  h += waveOctave(wp, normalize(vec2(0.35, -0.94)), 3.10, 0.74, t) * 0.14;',
    '  h += waveOctave(wp, normalize(vec2(-0.92, -0.39)), 5.40, 0.95, t) * 0.065;',
    '  h += (fbm(wp * 3.6 + vec2(0.0, t * 0.24)) - 0.5) * 0.14;',
    '',
    '  // Subtle fluid-glass wake near pointer',
    '  float dist = length(p - pointerUv);',
    '  float dome = exp(-dist * dist * 1.45) * 0.16 * uPointerActive;',
    '  float ripple = sin(dist * 8.5 - t * 2.6) * exp(-dist * 2.2) * 0.032 * uPointerActive;',
    '  return h + dome + ripple;',
    '}',
    '',
    'void main() {',
    '  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);',
    '  vec2 uv = (vUv - 0.5) * aspect;',
    '  vec2 inputShift = uPointer * 0.22 + uTilt * 0.30;',
    '',
    '  // Oblique deep-water perspective plane',
    '  float depth = clamp(1.25 - (vUv.y - 0.5) * 0.56 + inputShift.y * 0.15, 0.68, 2.05);',
    '  vec2 planeUv = (uv / depth) * 2.4 + inputShift * vec2(0.55, 0.42);',
    '  vec2 pointerPlane = ((uPointerLag * 0.5 * aspect) / depth) * 2.4 + inputShift * vec2(0.55, 0.42);',
    '',
    '  float t = uTime * 0.38;',
    '  float eps = 0.024;',
    '  float hC = oceanHeight(planeUv, t, pointerPlane);',
    '  float hX = oceanHeight(planeUv + vec2(eps, 0.0), t, pointerPlane);',
    '  float hY = oceanHeight(planeUv + vec2(0.0, eps), t, pointerPlane);',
    '',
    '  vec3 normal = normalize(vec3((hC - hX) / eps * 0.62, (hC - hY) / eps * 0.62, 1.0));',
    '  vec3 viewDir = normalize(vec3(-inputShift.x * 0.24, -inputShift.y * 0.20 - 0.26, 1.0));',
    '',
    '  // Realistic Schlick Fresnel for water (F0 ~ 0.02)',
    '  float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);',
    '  float fresnel = 0.02 + 0.98 * pow(1.0 - ndotv, 4.6);',
    '',
    '  // Reflected sky & studio horizon light',
    '  vec3 reflDir = reflect(-viewDir, normal);',
    '  float skyGrad = clamp(reflDir.y * 0.5 + 0.5, 0.0, 1.0);',
    '  vec3 skyReflect = mix(vec3(0.015, 0.04, 0.09), vec3(0.11, 0.36, 0.54), pow(skyGrad, 1.5));',
    '',
    '  // Key specular light & cool oceanic fill',
    '  vec3 keyDir = normalize(vec3(0.42 + inputShift.x * 0.52, 0.68 + inputShift.y * 0.40, 0.58));',
    '  vec3 rimDir = normalize(vec3(-0.62 - inputShift.x * 0.32, 0.28, 0.65));',
    '  vec3 halfKey = normalize(keyDir + viewDir);',
    '  vec3 halfRim = normalize(rimDir + viewDir);',
    '',
    '  float specSharp = pow(max(dot(normal, halfKey), 0.0), 110.0);',
    '  float specSheen = pow(max(dot(normal, halfKey), 0.0), 18.0);',
    '  float specRim = pow(max(dot(normal, halfRim), 0.0), 28.0);',
    '',
    '  // Deep abyssal subsurface scatter',
    '  vec3 deepWater = vec3(0.010, 0.022, 0.050);',
    '  vec3 scatter = vec3(0.024, 0.165, 0.245);',
    '  float crestMask = smoothstep(0.15, 0.85, hC);',
    '  vec3 waterBody = mix(deepWater, scatter, crestMask * 0.55);',
    '',
    '  vec3 color = mix(waterBody, skyReflect, fresnel * 0.82);',
    '  color += vec3(0.16, 0.66, 0.88) * specSheen * 0.22;',
    '  color += vec3(0.86, 0.96, 1.0) * specSharp * 0.95;',
    '  color += vec3(0.18, 0.82, 0.76) * specRim * 0.24;',
    '',
    '  // Subtle outer vignette for deep atmospheric framing',
    '  float vig = smoothstep(1.32, 0.24, length(vUv - 0.5));',
    '  color *= mix(0.54, 1.0, vig);',
    '',
    '  gl_FragColor = vec4(color, 1.0);',
    '}'
  ].join('\n');

  function compileShader(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  var program = null;
  var uniforms = null;

  if (gl) {
    var vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    var fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (vs && fs) {
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        program = null;
      }
    }
  }

  if (gl && program) {
    stage.classList.add('has-webgl');
    gl.useProgram(program);

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    var aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    uniforms = {
      resolution: gl.getUniformLocation(program, 'uResolution'),
      time: gl.getUniformLocation(program, 'uTime'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      pointerLag: gl.getUniformLocation(program, 'uPointerLag'),
      tilt: gl.getUniformLocation(program, 'uTilt'),
      pointerActive: gl.getUniformLocation(program, 'uPointerActive')
    };
  }

  function resizeCanvas() {
    var rect = heroSection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 820 ? 1 : 1.5);
    var w = Math.max(1, Math.floor(rect.width * dpr));
    var h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      if (gl && program) {
        gl.viewport(0, 0, w, h);
      }
    }
    if (reducedMotion) {
      renderFrame(0);
    }
  }

  function renderFrame(now) {
    var damp = 0.042;
    state.pointerX += (state.targetPointerX - state.pointerX) * damp;
    state.pointerY += (state.targetPointerY - state.pointerY) * damp;
    state.lagPointerX += (state.pointerX - state.lagPointerX) * 0.03;
    state.lagPointerY += (state.pointerY - state.lagPointerY) * 0.03;
    state.tiltX += (state.targetTiltX - state.tiltX) * damp;
    state.tiltY += (state.targetTiltY - state.tiltY) * damp;
    state.pointerActive += (state.targetPointerActive - state.pointerActive) * 0.05;

    if (!reducedMotion && now) {
      state.elapsed = (now - state.startTime) * 0.001 + 3.2;
    }

    if (gl && program && uniforms) {
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, state.elapsed);
      gl.uniform2f(uniforms.pointer, state.pointerX, state.pointerY);
      gl.uniform2f(uniforms.pointerLag, state.lagPointerX, state.lagPointerY);
      gl.uniform2f(uniforms.tilt, state.tiltX, state.tiltY);
      gl.uniform1f(uniforms.pointerActive, state.pointerActive);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    } else if (fallbackSurface) {
      var shiftX = (state.pointerX * 14 + state.tiltX * 18).toFixed(2);
      var shiftY = (-state.pointerY * 14 - state.tiltY * 18).toFixed(2);
      fallbackSurface.style.transform = 'translate3d(' + shiftX + 'px, ' + shiftY + 'px, 0)';
    }
  }

  var lastRenderTime = 0;
  var frameInterval = window.innerWidth < 820 ? 1000 / 30 : 0;

  function loop(now) {
    if (reducedMotion || !state.isWindowActive || document.hidden) {
      state.rafId = 0;
      lastRenderTime = 0;
      return;
    }
    if (!frameInterval || !lastRenderTime || now - lastRenderTime >= frameInterval) {
      renderFrame(now);
      lastRenderTime = now;
    }
    state.rafId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (reducedMotion || state.rafId || !state.isWindowActive || document.hidden) return;
    state.rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
      lastRenderTime = 0;
    }
  }

  window.csiLiquidHero = {
    setActive: function (isActive) {
      state.isWindowActive = !!isActive;
      if (state.isWindowActive) {
        resizeCanvas();
        if (reducedMotion) {
          renderFrame(0);
        } else {
          startLoop();
        }
      } else {
        stopLoop();
      }
    }
  };

  function handleReducedMotionChange(e) {
    reducedMotion = e.matches;
    if (reducedMotion) {
      stopLoop();
      state.targetPointerX = 0;
      state.targetPointerY = 0;
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.pointerX = 0;
      state.pointerY = 0;
      state.tiltX = 0;
      state.tiltY = 0;
      state.pointerActive = 0;
      renderFrame(0);
    } else {
      setupDeviceTilt();
      startLoop();
    }
  }

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', handleReducedMotionChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(handleReducedMotionChange);
  }

  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopLoop();
    } else if (state.isWindowActive && !reducedMotion) {
      startLoop();
    }
  });

  resizeCanvas();
  if (reducedMotion) {
    renderFrame(0);
  } else {
    setupDeviceTilt();
    startLoop();
  }
})();

  

/* ==========================================================================
   CSI VIT Chennai — Sleek Dark-Tech Circuit & Telemetry Background Canvas
   Active ONLY on non-intro tabs (About, Divisions, Projects, Events, Team,
   Contact). Pauses automatically on Intro and under prefers-reduced-motion.
   ========================================================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('tech-bg-canvas');
  var stage = document.getElementById('window-stage');
  if (!canvas || !stage) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reducedMotion = motionQuery.matches;

  /* Colours come from the CSS tokens so the theme stays in one place */
  var rootStyle = getComputedStyle(document.documentElement);
  var SKY = rootStyle.getPropertyValue('--accent-sky-rgb').trim() || '56, 189, 248';
  var TEAL = rootStyle.getPropertyValue('--accent-teal-rgb').trim() || '45, 212, 191';

  var state = {
    active: false,
    rafId: 0,
    width: 0,
    height: 0,
    dpr: 1,
    nodes: [],
    pulses: [],
    pointerX: -9999,
    pointerY: -9999,
    lastTime: performance.now()
  };

  function createNodes() {
    var area = state.width * state.height;
    var count = Math.max(22, Math.min(48, Math.floor(area / 32000)));
    if (state.width < 820) count = Math.round(count * 0.5);
    state.nodes = [];
    for (var i = 0; i < count; i++) {
      var isTeal = i % 3 === 0;
      state.nodes.push({
        x: Math.random() * state.width,
        y: Math.random() * state.height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1.0,
        hue: isTeal ? TEAL : SKY,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    var rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    state.width = rect.width;
    state.height = rect.height;
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    createNodes();
    if (reducedMotion && state.active) {
      drawFrame(performance.now(), true);
    }
  }

  function drawFrame(now, isStatic) {
    var w = state.width;
    var h = state.height;
    ctx.clearRect(0, 0, w, h);

    var nodes = state.nodes;
    var maxDist = Math.min(185, Math.max(125, w * 0.14));
    var t = now * 0.001;

    // Move nodes gently
    if (!isStatic) {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
      }
    }

    // Draw crisp telemetry connections between nearby nodes
    ctx.lineWidth = 0.85;
    for (var a = 0; a < nodes.length; a++) {
      var n1 = nodes[a];
      for (var b = a + 1; b < nodes.length; b++) {
        var n2 = nodes[b];
        var dx = n2.x - n1.x;
        var dy = n2.y - n1.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          var alpha = (1 - dist / maxDist) * 0.18;
          ctx.strokeStyle = 'rgba(' + SKY + ', ' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
        }
      }

      // Subtle cursor connection tether
      if (state.pointerX > 0 && state.pointerY > 0) {
        var pdx = state.pointerX - n1.x;
        var pdy = state.pointerY - n1.y;
        var pdist = Math.sqrt(pdx * pdx + pdy * pdy);
        if (pdist < maxDist * 1.15) {
          var pAlpha = (1 - pdist / (maxDist * 1.15)) * 0.28;
          ctx.strokeStyle = 'rgba(' + TEAL + ', ' + pAlpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(state.pointerX, state.pointerY);
          ctx.stroke();
        }
      }
    }

    // Draw glowing node points
    for (var k = 0; k < nodes.length; k++) {
      var pt = nodes[k];
      var pulse = isStatic ? 0.75 : (0.55 + 0.45 * Math.sin(t * 1.8 + pt.phase));
      ctx.fillStyle = 'rgba(' + pt.hue + ', ' + (0.28 + pulse * 0.42).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();

      // Occasional outer ring on larger nodes
      if (pt.r > 1.9) {
        ctx.strokeStyle = 'rgba(' + pt.hue + ', ' + (0.12 + pulse * 0.14).toFixed(3) + ')';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r + 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function loop(now) {
    if (!state.active || reducedMotion || document.hidden) {
      state.rafId = 0;
      return;
    }
    drawFrame(now, false);
    state.rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (!state.active || reducedMotion || state.rafId || document.hidden) return;
    state.rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
  }

  stage.addEventListener('pointermove', function (e) {
    if (!state.active || reducedMotion) return;
    var rect = stage.getBoundingClientRect();
    state.pointerX = e.clientX - rect.left;
    state.pointerY = e.clientY - rect.top;
  }, { passive: true });

  stage.addEventListener('pointerleave', function () {
    state.pointerX = -9999;
    state.pointerY = -9999;
  }, { passive: true });

  window.csiTechBg = {
    setActive: function (isActive) {
      state.active = !!isActive;
      if (state.active) {
        if (!state.width) resize();
        if (reducedMotion) {
          drawFrame(performance.now(), true);
        } else {
          start();
        }
      } else {
        stop();
      }
    }
  };

  function onMotionChange(e) {
    reducedMotion = e.matches;
    if (reducedMotion) {
      stop();
      if (state.active) drawFrame(performance.now(), true);
    } else if (state.active) {
      start();
    }
  }

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(onMotionChange);
  }

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stop();
    } else if (state.active && !reducedMotion) {
      start();
    }
  });
  resize();
})();

  

/* Intro splash and mobile navigation */
(function () {
  var boot = document.getElementById('boot');
  if (boot) {
    var seen = false;
    try { seen = sessionStorage.getItem('csi-boot') === '1'; } catch (e) {}
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      boot.remove();
    } else {
      var finish = function () {
        if (!boot || !boot.parentNode) return;
        boot.classList.add('done');
        try { sessionStorage.setItem('csi-boot', '1'); } catch (e) {}
        window.setTimeout(function () { if (boot.parentNode) boot.remove(); }, 600);
      };
      var timer = window.setTimeout(finish, 1500);
      boot.addEventListener('click', function () { window.clearTimeout(timer); finish(); });
      document.addEventListener('keydown', function () { window.clearTimeout(timer); finish(); }, { once: true });
    }
  }

  // Lightweight 3D network + tiny crawler. Canvas only; no external 3D runtime.
  (function initNetworkCrawler() {
    var canvas = document.getElementById('identity-network-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var mobile = window.matchMedia && window.matchMedia('(max-width: 820px)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25);
    var w = 0, h = 0, raf = 0, last = 0, elapsed = 0, active = true;
    var pointer = { x: 0, y: 0 };
    var nodes = [];
    var latitudes = 7, longitudes = 12;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = [];
      for (var lat = 1; lat < latitudes; lat++) {
        var phi = Math.PI * (lat / latitudes - .5);
        for (var lon = 0; lon < longitudes; lon++) {
          var theta = Math.PI * 2 * lon / longitudes;
          nodes.push({
            x: Math.cos(phi) * Math.cos(theta),
            y: Math.sin(phi),
            z: Math.cos(phi) * Math.sin(theta)
          });
        }
      }
    }

    function project(node, angle) {
      var ca = Math.cos(angle), sa = Math.sin(angle);
      var x = node.x * ca - node.z * sa;
      var z = node.x * sa + node.z * ca;
      var tilt = -.16 + pointer.y * .07;
      var cy = Math.cos(tilt), sy = Math.sin(tilt);
      var y = node.y * cy - z * sy;
      z = node.y * sy + z * cy;
      var perspective = 1.65 / (1.65 + z * .7);
      return {
        x: w * .5 + (x + pointer.x * .08) * Math.min(w, h) * .39 * perspective,
        y: h * .48 + y * Math.min(w, h) * .39 * perspective,
        z: z,
        scale: perspective
      };
    }

    function drawSpider(x, y, scale, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      var leg = 8 * scale;
      ctx.lineWidth = Math.max(.8, 1.25 * scale);
      ctx.strokeStyle = 'rgba(99,225,242,.9)';
      ctx.shadowColor = 'rgba(42,205,235,.8)';
      ctx.shadowBlur = 8 * scale;
      for (var i = 0; i < 4; i++) {
        var side = i < 2 ? -1 : 1;
        var step = (i % 2) * 2 - .5;
        ctx.beginPath();
        ctx.moveTo(side * 2 * scale, step * scale);
        ctx.lineTo(side * leg, (step - 4) * scale);
        ctx.lineTo(side * (leg + 4 * scale), (step + (i%2 ? 5 : -5)) * scale);
        ctx.stroke();
      }
      ctx.fillStyle = '#b9f7ff';
      ctx.beginPath(); ctx.ellipse(0, 0, 3.1*scale, 4.2*scale, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#39d7e5';
      ctx.beginPath(); ctx.arc(0, -4*scale, 2*scale, 0, Math.PI*2); ctx.fill();
      ctx.restore();
    }

    function frame(time) {
      if (!active || document.hidden) { raf = 0; return; }
      if (!reduced && time - last < (mobile ? 50 : 33)) { raf = requestAnimationFrame(frame); return; }
      last = time;
      elapsed += reduced ? 0 : (mobile ? .009 : .012);
      ctx.clearRect(0, 0, w, h);
      var angle = reduced ? .55 : elapsed;
      var projected = nodes.map(function (n) { return project(n, angle); });
      var maxDist = mobile ? 1.04 : 1.08;

      // Connect neighbouring points into a soft wireframe globe.
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var dx = nodes[i].x - nodes[j].x;
          var dy = nodes[i].y - nodes[j].y;
          var dz = nodes[i].z - nodes[j].z;
          var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          if (dist < maxDist) {
            var a = projected[i], b = projected[j];
            var depth = Math.max(0, (a.z + b.z + 2) / 4);
            ctx.strokeStyle = 'rgba(75,190,224,' + (.045 + depth * .11) + ')';
            ctx.lineWidth = .55 + depth * .35;
            ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
          }
        }
      }
      // Node lights.
      projected.forEach(function (p, i) {
        var alpha = .22 + Math.max(0, p.z) * .38;
        ctx.fillStyle = 'rgba(115,226,245,' + alpha + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, (1 + Math.max(0,p.z)*.7) * p.scale, 0, Math.PI*2); ctx.fill();
      });

      // Crawler follows a curved route around the 3D network sphere.
      var t = elapsed * .55 + .8;
      var crawlerNode = {
        x: Math.cos(t) * Math.cos(t*.43),
        y: Math.sin(t*.43) * .7,
        z: Math.sin(t) * Math.cos(t*.43)
      };
      var cp = project(crawlerNode, angle);
      if (cp.z > -.5) drawSpider(cp.x, cp.y, mobile ? .8 : 1, t*.4);
      if (!reduced) raf = requestAnimationFrame(frame);
    }

    function start() { if (!raf && active && !document.hidden && !reduced) raf = requestAnimationFrame(frame); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    canvas.addEventListener('pointermove', function (e) {
      if (reduced || mobile) return;
      var r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX-r.left)/r.width-.5)*2;
      pointer.y = ((e.clientY-r.top)/r.height-.5)*2;
    }, { passive: true });
    window.addEventListener('resize', function () { resize(); if (reduced) frame(0); }, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
    var observer = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      active = entries[0].isIntersecting;
      if (active) { if (reduced) frame(0); else start(); } else stop();
    }, { threshold: 0.05 }) : null;
    resize();
    if (observer) observer.observe(canvas); else if (reduced) frame(0); else start();
    if (reduced) frame(0);
  })();

  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
})();


/* CSI Home redesign accents: rotating command phrase + subtle pointer parallax. */
(function () {
  var line = document.getElementById('hero-typed-line');
  var identity = document.querySelector('.hero-identity');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (line && !reduceMotion) {
    var phrases = (line.getAttribute('data-phrases') || '').split('|').filter(Boolean);
    var phraseIndex = 0;
    var timer = null;
    function cyclePhrase() {
      if (!phrases.length) return;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      line.classList.add('is-erasing');
      window.setTimeout(function () {
        line.textContent = phrases[phraseIndex];
        line.classList.remove('is-erasing');
      }, 240);
    }
    timer = window.setInterval(cyclePhrase, 3600);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && timer) {
        window.clearInterval(timer);
        timer = null;
      } else if (!document.hidden && !timer) {
        timer = window.setInterval(cyclePhrase, 3600);
      }
    });
  }

  if (identity && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var raf = 0;
    identity.addEventListener('pointermove', function (event) {
      var rect = identity.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
      var y = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        identity.style.setProperty('--pointer-x', x.toFixed(2) + 'deg');
        identity.style.setProperty('--pointer-y', y.toFixed(2) + 'deg');
      });
    });
    identity.addEventListener('pointerleave', function () {
      identity.style.setProperty('--pointer-x', '0deg');
      identity.style.setProperty('--pointer-y', '0deg');
    });
  }
})();
