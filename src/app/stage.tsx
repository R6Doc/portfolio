"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { BG, chapters, STRUCTURE } from "./chapters";
import { build, word } from "./shapes";

const vertexShader = /* glsl */ `
  attribute vec4 aFrom;
  attribute vec4 aTo;
  attribute vec3 aSeed;
  uniform float uMix, uTime, uSize, uCalm, uFloor, uFloorTop;
  uniform vec2 uMouse;
  uniform vec3 uShock;
  varying float vTone;
  varying float vGlow;
  varying float vFade;

  void main() {
    // Particles leave and arrive at different moments, so shapes pour into each other.
    float m = smoothstep(0.0, 1.0, clamp(uMix * 1.5 - aSeed.x * 0.5, 0.0, 1.0));
    vec3 p = mix(aFrom.xyz, aTo.xyz, m);
    float flight = sin(m * 3.14159) * uCalm;
    float a = aSeed.y * 6.2831 + uTime * 0.5;
    p += vec3(cos(a), sin(a * 1.3), sin(a)) * flight * (0.3 + aSeed.z * 1.1);
    p += sin(uTime * (0.5 + aSeed) + aSeed * 40.0) * 0.004 * uCalm;

    vec4 w = modelMatrix * vec4(p, 1.0);

    vec2 d = w.xy - uMouse;
    float push = exp(-dot(d, d) * 7.0) * uCalm;
    w.xy += normalize(d + 0.0001) * push * 0.26;
    w.z += push * 0.5;

    float age = uTime - uShock.z;
    vec2 s = w.xy - uShock.xy;
    float wave = exp(-pow(length(s) - age * 5.0, 2.0) * 4.0) * exp(-age * 1.6) * uCalm;
    w.xyz += vec3(normalize(s + 0.0001), 0.8) * wave * 0.9;

    vTone = mix(aFrom.w, aTo.w, m);
    // A slow pulse crossing the object reads as data moving through it.
    vGlow = pow(0.5 + 0.5 * sin(p.x * 1.4 + p.y * 0.5 - uTime * 1.9), 20.0) * uCalm;

    vec4 mv = viewMatrix * w;
    gl_Position = projectionMatrix * mv;
    // The valley floor dims where the hero and contact text sits.
    vFade = mix(1.0, smoothstep(uFloorTop - 0.5, uFloorTop, gl_Position.y / gl_Position.w), uFloor);
    gl_PointSize = uSize * (0.8 + vTone * 0.35 + vGlow * 1.1 + push) / -mv.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uLow, uHigh;
  uniform float uAlpha;
  varying float vTone;
  varying float vGlow;
  varying float vFade;
  void main() {
    // Square points: pixels, not paint.
    float lit = clamp(vTone + vGlow, 0.0, 1.0);
    gl_FragColor = vec4(mix(uLow, uHigh, lit), mix(0.6, 1.0, lit) * uAlpha * vFade);
    #include <colorspace_fragment>
  }
`;

const ease = (a: number, b: number, v: number) => {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export default function Stage() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = host.current!;
    const sections = chapters.map((c) => document.getElementById(c.id)!);
    const calmQuery = matchMedia("(prefers-reduced-motion: reduce)");

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // Sections keep their own CSS backgrounds.
    }
    el.appendChild(renderer.domElement);
    root.classList.add("live");

    const small = innerWidth < 900;
    const COUNT = small ? 14000 : 32000;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
    camera.position.z = 7.5;

    const wordWidth = () => Math.min(2 * 7.5 * Math.tan(Math.PI / 8) * (innerWidth / innerHeight) * 0.86, 9);
    const shapes = chapters.map((c) => build(c.shape, COUNT, wordWidth()));
    const playIndex = chapters.findIndex((c) => c.shape === "word");
    let wordTarget: Float32Array | null = null;
    let lastWord = "HOLA";

    const geometry = new THREE.BufferGeometry();
    const from = new THREE.BufferAttribute(shapes[0].slice(), 4).setUsage(THREE.DynamicDrawUsage);
    const to = new THREE.BufferAttribute(shapes[1].slice(), 4).setUsage(THREE.DynamicDrawUsage);
    const seed = new Float32Array(COUNT * 3).map(() => Math.random());
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
    geometry.setAttribute("aFrom", from);
    geometry.setAttribute("aTo", to);
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));

    const uniforms = {
      uMix: { value: 0 }, uTime: { value: 0 }, uSize: { value: 30 }, uCalm: { value: 1 }, uAlpha: { value: 1 }, uFloor: { value: 1 }, uFloorTop: { value: -0.3 },
      uMouse: { value: new THREE.Vector2(99, 99) }, uShock: { value: new THREE.Vector3(0, 0, -99) },
      uLow: { value: new THREE.Color() }, uHigh: { value: new THREE.Color() },
    };
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    const accents = chapters.map((c) => new THREE.Color(c.accent));
    uniforms.uLow.value.set(STRUCTURE);
    renderer.setClearColor(BG, 1);

    const tags = chapters.map((c) => (c.labels ?? []).map((l) => {
      const node = document.createElement("span");
      node.className = "tag";
      node.textContent = l.text;
      node.style.setProperty("--accent", c.accent);
      el.appendChild(node);
      return { node, at: new THREE.Vector3(...l.at) };
    }));
    const spot = new THREE.Vector3();

    const pose = (i: number) => {
      const c = chapters[i];
      const wide = innerWidth >= 900;
      if (c.shape === "valley") return { x: 0, y: wide ? -1.7 : -1.5, z: 0, tilt: 0.2, sway: 0.06, scale: 1 };
      if (c.shape === "drift") return { x: 0, y: 0, z: 0, tilt: 0, sway: 0.05, scale: 1 };
      if (c.shape === "word") return { x: 0, y: 0.35, z: 0, tilt: 0, sway: 0.16, scale: 1 };
      const reach = Math.min((innerWidth / innerHeight) * 1.45, 2.7);
      const flat = c.shape === "ledger" ? 0.35 : c.shape === "conveyor" || c.shape === "gem" ? 0.3 : 0.1;
      return { x: wide ? c.side * reach : 0, y: wide ? 0 : 0.3, z: 0, tilt: flat, sway: c.shape === "layers" ? 0.75 : 0.5, scale: wide ? Math.min(0.8, (innerWidth / innerHeight) * 0.5) * (c.shape === "redirects" ? 0.84 : 1) : 0.52 };
    };

    let edges: number[] = [];
    const measure = () => {
      edges = sections.slice(1).map((s) => s.getBoundingClientRect().top + scrollY);
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      uniforms.uSize.value = innerHeight * dpr * 0.0165;
      uniforms.uFloorTop.value = innerWidth >= 900 ? -0.3 : 0.02;
      measure();
    };
    resize();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);

    const mouse = new THREE.Vector2(99, 99);
    const toWorld = (e: PointerEvent) => {
      const h = 7.5 * Math.tan(Math.PI / 8);
      return [((e.clientX / innerWidth) * 2 - 1) * h * camera.aspect, (1 - (e.clientY / innerHeight) * 2) * h] as const;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") mouse.set(...toWorld(e));
    };
    const onLeave = () => mouse.set(99, 99);
    const onDown = (e: PointerEvent) => uniforms.uShock.value.set(...toWorld(e), uniforms.uTime.value);
    const onWord = (e: Event) => {
      lastWord = (e as CustomEvent<string>).detail.trim() || "HOLA";
      wordTarget = word(lastWord, COUNT, wordWidth());
    };
    document.fonts.ready.then(() => { wordTarget = word(lastWord, COUNT, wordWidth()); });

    let pair = 0, active = -1, frame = 0, last = performance.now(), smooth = scrollY;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const calm = calmQuery.matches;
      uniforms.uCalm.value = calm ? 0 : 1;
      uniforms.uTime.value += dt;
      uniforms.uMouse.value.lerp(mouse, 1 - Math.exp(-dt * 9));

      smooth = calm || Math.abs(scrollY - smooth) > innerHeight * 3 ? scrollY : smooth + (scrollY - smooth) * (1 - Math.exp(-dt * 10));
      const eye = smooth + innerHeight / 2;
      const band = innerHeight * 0.3;
      let i = edges.findIndex((y) => eye < y + band);
      if (i < 0) i = edges.length - 1;
      const raw = ease(edges[i] - band, edges[i] + band, eye);
      const mix = calm ? Math.round(raw) : raw;

      if (i !== pair) {
        pair = i;
        (from.array as Float32Array).set(shapes[i]);
        (to.array as Float32Array).set(shapes[i + 1]);
        from.needsUpdate = to.needsUpdate = true;
      }

      if (wordTarget) {
        const cur = shapes[playIndex];
        let moving = 0;
        for (let n = 0; n < cur.length; n++) {
          const gap = wordTarget[n] - cur[n];
          moving = Math.max(moving, Math.abs(gap));
          cur[n] += calm ? gap : gap * (1 - Math.exp(-dt * (3 + seed[(n >> 2) * 3] * 7)));
        }
        if (moving < 0.002) wordTarget = null;
        const slot = pair === playIndex ? from : pair + 1 === playIndex ? to : null;
        if (slot) { (slot.array as Float32Array).set(cur); slot.needsUpdate = true; }
      }

      uniforms.uMix.value = mix;
      uniforms.uFloor.value = (chapters[i].shape === "valley" ? 1 - mix : 0) + (chapters[i + 1].shape === "valley" ? mix : 0);
      uniforms.uHigh.value.lerpColors(accents[i], accents[i + 1], mix);

      const near = mix < 0.5 ? i : i + 1;
      if (near !== active) {
        active = near;
        root.style.setProperty("--stage-accent", chapters[near].accent);
      }

      const A = pose(i), B = pose(i + 1);
      const L = (k: keyof typeof A) => A[k] + (B[k] - A[k]) * mix;
      const t = uniforms.uTime.value;
      const mx = calm || Math.abs(mouse.x) > 50 ? 0 : mouse.x, my = calm || Math.abs(mouse.y) > 50 ? 0 : mouse.y;
      points.position.set(L("x"), L("y"), L("z"));
      points.scale.setScalar(L("scale"));
      points.rotation.y = (calm ? 0.35 : Math.sin(t * 0.35)) * L("sway") + mx * 0.02;
      points.rotation.x = L("tilt") - my * 0.02;

      // On narrow screens the text sits over the object, so it steps back once you are reading.
      const reading = Math.min(...edges.map((y) => Math.abs(eye - y))) / innerHeight;
      const open = near === 0 || chapters[near].shape === "word" || near === chapters.length - 1;
      uniforms.uAlpha.value = innerWidth >= 900 || open ? 0.95 : 0.95 * (1 - ease(0.34, 0.47, reading));

      renderer.render(scene, camera);

      // Labels follow their points, and only show once the object has settled.
      const settled = innerWidth >= 900 ? 1 - ease(0.02, 0.2, Math.min(mix, 1 - mix)) : 0;
      tags.forEach((group, n) => group.forEach(({ node, at }) => {
        const show = n === near ? settled : 0;
        node.style.opacity = String(show);
        if (!show) return;
        spot.copy(at).applyMatrix4(points.matrixWorld).project(camera);
        // 30px covers the label's own offset plus a margin, so it never leaves the screen.
        const x = Math.min(((spot.x + 1) / 2) * innerWidth, innerWidth - node.offsetWidth - 30);
        node.style.transform = `translate(${x}px, ${((1 - spot.y) / 2) * innerHeight}px)`;
      }));
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };

    addEventListener("resize", resize);
    addEventListener("pointermove", onMove);
    addEventListener("pointerdown", onDown);
    document.documentElement.addEventListener("pointerleave", onLeave);
    addEventListener("stage:word", onWord);
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      removeEventListener("stage:word", onWord);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      el.replaceChildren();
      root.classList.remove("live");
    };
  }, []);

  return <div ref={host} className="stage" aria-hidden="true" />;
}
