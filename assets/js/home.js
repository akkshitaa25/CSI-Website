/* CSI VIT Chennai — homepage behavior */

/* ==========================================================================
   CSI VIT Chennai — Front Intro Realistic Liquid Ocean / Fluid-Glass Effect
   Strictly confined to #win-intro. Pauses automatically when switching away.
   Supports pointer, device tilt, WebGL fallback, and prefers-reduced-motion.
   ========================================================================== */

(function () {
  'use strict';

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

  function loop(now) {
    if (reducedMotion || !state.isWindowActive || document.hidden) {
      state.rafId = 0;
      return;
    }
    renderFrame(now);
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
