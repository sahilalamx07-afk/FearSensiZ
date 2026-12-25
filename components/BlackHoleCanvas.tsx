'use client';

import { useEffect, useRef, type RefObject } from 'react';

/* ------------------------------------------------------------------
   WebGL fragment shader — a stylised black hole:
   dark event horizon · thin photon ring · lensed arch of light over
   the top · flat accretion disk edge to edge · gas streaks flowing
   around it, brighter on the approaching side · soft bloom · stars.
   ------------------------------------------------------------------ */
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform vec2  uRes;
  uniform float uTime;
  uniform float uRadius;
  uniform float uCenterY;
  uniform vec2  uPointer;
  uniform float uEnergy;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  vec2 rot(vec2 p, float a) {
    float c = cos(a), s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  vec3 palette(float I) {
    vec3 violet = vec3(0.486, 0.302, 1.0);
    vec3 orchid = vec3(0.898, 0.545, 1.0);
    vec3 core   = vec3(1.0, 0.957, 1.0);
    vec3 c = mix(violet, orchid, smoothstep(0.12, 0.75, I));
    return mix(c, core, smoothstep(0.75, 1.9, I));
  }

  void main() {
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    p.y -= uCenterY;

    /* slight tilt toward the pointer */
    p = rot(p, uPointer.x * 0.03);
    p += vec2(uPointer.x * 0.012, -uPointer.y * 0.008);

    float R = uRadius;
    float r = length(p);
    float ang = atan(p.y, p.x);

    /* ---------- faint stars ---------- */
    float stars = 0.0;
    {
      vec2 sp = p * 110.0;
      vec2 id = floor(sp);
      vec2 f = fract(sp) - 0.5;
      float h = hash21(id);
      vec2 off = vec2(hash21(id + 3.1), hash21(id + 7.7)) - 0.5;
      float d = length(f - off * 0.7);
      float tw = 0.55 + 0.45 * sin(uTime * 1.4 + h * 40.0);
      stars = (1.0 - smoothstep(0.0, 0.055, d)) * step(0.86, h) * tw;
      stars *= smoothstep(R * 1.3, R * 2.8, r);
    }

    /* ---------- flat accretion disk, edge to edge ---------- */
    vec2 q = vec2(p.x, p.y * 5.0);
    float dr = length(q);
    float dAng = atan(q.y, q.x);
    float inner = R * 1.05;
    float radial = smoothstep(inner, inner * 1.2, dr) * exp(-(dr - inner) * 2.4);
    float streak = fbm(vec2(dAng * 2.4 + uTime * 0.30, dr * 7.0 - uTime * 0.50));
    streak = 0.45 + 1.15 * streak;
    float side = 0.42 + 0.58 * (0.5 + 0.5 * cos(dAng - 0.6));
    float diskI = radial * streak * side * 1.5 * uEnergy;

    /* ---------- thin photon ring ---------- */
    float ringW = R * 0.05;
    float ringD = abs(r - R * 1.035);
    float ring = exp(-(ringD * ringD) / (ringW * ringW)) * 1.9;

    /* ---------- lensed arch over the top ---------- */
    float archR = R * 1.22;
    float archX = (r - archR) / (R * 0.15);
    float arch = exp(-archX * archX) * smoothstep(-0.25, 0.5, p.y / R);
    arch *= 0.75 + 0.25 * cos(ang - 1.5708);
    arch *= 0.85 * uEnergy;

    /* ---------- vertical lensed streak ---------- */
    float vx = p.x / (R * 0.085);
    float vcol = exp(-vx * vx) * smoothstep(R * 1.0, R * 1.35, abs(p.y)) * exp(-abs(p.y) * 2.0);
    vcol *= 0.45 * uEnergy;

    /* ---------- soft bloom ---------- */
    float glow = exp(-r * 3.2) * 0.30 + exp(-(r * r) / (R * R * 4.5)) * 0.55;
    glow *= uEnergy;

    /* ---------- event horizon ---------- */
    float horizon = 1.0 - smoothstep(R * 0.97, R * 1.005, r);

    float I = ring + arch + vcol + glow + stars * 0.9;
    vec3 col = palette(I) * I * (1.0 - horizon);

    /* the front half of the disk passes in front of the hole */
    float occ = mix(1.0 - horizon, 1.0, step(p.y, 0.0));
    col += palette(diskI) * diskI * occ;

    /* gentle edge falloff */
    vec2 raw = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    col *= 1.0 - 0.25 * smoothstep(0.55, 1.05, length(raw));

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* 2D canvas fallback when WebGL is unavailable */
function draw2D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  radius: number,
  centerY: number,
  time: number,
  energy: number,
) {
  const R = radius * h;
  const cx = w / 2;
  const cy = h / 2 - centerY * h;

  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'lighter';

  const g = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 4);
  g.addColorStop(0, `rgba(124,77,255,${0.4 * energy})`);
  g.addColorStop(0.45, `rgba(229,139,255,${0.12 * energy})`);
  g.addColorStop(1, 'rgba(124,77,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const k = i / 46;
    ctx.strokeStyle = k < 0.2 ? '#FFF4FF' : k < 0.55 ? '#E58BFF' : '#7C4DFF';
    ctx.globalAlpha = (0.55 * (1 - k) + 0.08) * energy;
    ctx.lineWidth = 1 + R * 0.025;
    ctx.setLineDash([R * (1 + (i % 5) * 0.3), R * 0.12]);
    ctx.lineDashOffset = -time * (0.09 - k * 0.05) * (R / 100);
    const a = R * (1.02 + k * 0.75);
    const y = cy + (i % 9) * R * 0.012 - R * 0.04;
    ctx.beginPath();
    ctx.moveTo(cx - R * 5, y);
    ctx.bezierCurveTo(cx - a * 1.5, y, cx - a * 1.15, cy, cx - a, cy - a * 0.22);
    ctx.bezierCurveTo(cx - a * 0.8, cy - a * 1.2, cx + a * 0.8, cy - a * 1.2, cx + a, cy - a * 0.22);
    ctx.bezierCurveTo(cx + a * 1.15, cy, cx + a * 1.5, y, cx + R * 5, y);
    ctx.stroke();
  }

  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';

  /* event horizon */
  ctx.fillStyle = '#07050F';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  /* photon ring */
  ctx.strokeStyle = '#FFF4FF';
  ctx.shadowColor = '#E58BFF';
  ctx.shadowBlur = 24;
  ctx.lineWidth = Math.max(2, R * 0.035);
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.035, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
}

export default function BlackHoleCanvas({ progressRef }: { progressRef: RefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let raf = 0;
    let running = true;
    let inView = true;
    let cleanup = () => {};

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const smooth = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };

    const params = (p: number) => {
      const grow = smooth(0.18, 0.45, p);
      const sink = smooth(0.45, 0.70, p);
      return {
        radius: 0.105 + grow * 0.065 - sink * 0.012,
        centerY: -0.08 + sink * 0.28,
        energy: 1,
      };
    };

    /* Reduced motion: the hole sits on the dashboard's top edge so the
       headline stays readable. Measured from the layout, not guessed. */
    let reducedCenterY = 0.2;
    const measureReduced = () => {
      if (!reduced) return;
      const stage = canvas.parentElement;
      const dash = document.querySelector<HTMLElement>('.bh-dash');
      if (!stage || !dash) return;
      const sr = stage.getBoundingClientRect();
      const dr = dash.getBoundingClientRect();
      if (sr.height > 0) reducedCenterY = 0.5 - (dr.top - sr.top) / sr.height - 0.055;
    };
    measureReduced();

    (async () => {
      let renderer: import('three').WebGLRenderer | null = null;
      let material: import('three').ShaderMaterial | null = null;
      let camera: import('three').OrthographicCamera | null = null;
      let scene: import('three').Scene | null = null;

      try {
        const THREE = await import('three');
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x07050f, 1);

        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        material = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uRes: { value: new THREE.Vector2(1, 1) },
            uTime: { value: 0 },
            uRadius: { value: 0.105 },
            uCenterY: { value: -0.08 },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uEnergy: { value: 1 },
          },
        });
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

        const resize = () => {
          const w = canvas.clientWidth || 1;
          const h = canvas.clientHeight || 1;
          renderer!.setSize(w, h, false);
          material!.uniforms.uRes.value.set(w, h);
          measureReduced();
        };
        resize();
        window.addEventListener('resize', resize);
        cleanup = () => window.removeEventListener('resize', resize);
      } catch {
        renderer = null;
      }

      if (!renderer) {
        /* ---- 2D fallback ---- */
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const resize = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = canvas.clientWidth || 1;
          const h = canvas.clientHeight || 1;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          measureReduced();
        };
        resize();
        window.addEventListener('resize', resize);
        cleanup = () => window.removeEventListener('resize', resize);

        let t0 = performance.now();
        const loop = () => {
          if (disposed) return;
          raf = requestAnimationFrame(loop);
          if (!running || !inView) return;
          const prm = params(reduced ? 1 : progressRef.current ?? 0);
          if (reduced) {
            prm.centerY = reducedCenterY;
            prm.radius = 0.115;
          }
          const time = reduced ? 0 : (performance.now() - t0) / 1000;
          draw2D(ctx, canvas.clientWidth, canvas.clientHeight, prm.radius, prm.centerY, time, prm.energy);
        };
        loop();
        return;
      }

      /* ---- WebGL loop ---- */
      let last = performance.now();
      const loop = (now: number) => {
        if (disposed) return;
        raf = requestAnimationFrame(loop);
        if (!running || !inView) {
          last = now;
          return;
        }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.2);
        pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.2);

        const prm = params(reduced ? 1 : progressRef.current ?? 0);
        if (reduced) {
            prm.centerY = reducedCenterY;
            prm.radius = 0.115;
          }
        const u = material!.uniforms;
        u.uTime.value = reduced ? 0 : now / 1000;
        u.uRadius.value = prm.radius;
        u.uCenterY.value = prm.centerY;
        u.uEnergy.value = prm.energy;
        u.uPointer.value.set(pointer.x, pointer.y);

        renderer!.render(scene!, camera!);
      };
      raf = requestAnimationFrame(loop);

      /* pause rendering when off screen or the tab is hidden */
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 },
      );
      io.observe(canvas);

      const onVis = () => {
        running = !document.hidden;
      };
      document.addEventListener('visibilitychange', onVis);

      const prevCleanup = cleanup;
      cleanup = () => {
        prevCleanup();
        io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      cleanup();
    };
  }, [progressRef]);

  return <canvas ref={canvasRef} className="bh-canvas" aria-hidden="true" />;
}
