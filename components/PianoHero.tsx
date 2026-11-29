"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const NOTES = [0, 2, 4, 5, 7, 9, 11];
const C4 = 261.63;

/** Full-bleed 3D piano keyboard: keys press in a slow wave and play a soft note on tap. */
export default function PianoHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PI = Math.PI;

    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b0a09, 9, 26);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    scene.add(new THREE.HemisphereLight(0xfff1d6, 0x0b0a09, 0.6 * PI));
    const key = new THREE.SpotLight(0xffe2a8, 2.2 * PI, 40, 0.5, 0.6, 0);
    key.position.set(-4, 9, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0004;
    scene.add(key);
    const rim = new THREE.PointLight(0xc9a45c, 1.3 * PI, 20, 0);
    rim.position.set(6, 2.5, -3);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0x8090ff, 0.15 * PI);
    fill.position.set(5, 3, 8);
    scene.add(fill);

    const g = new THREE.Group();
    scene.add(g);
    const ivory = new THREE.MeshPhysicalMaterial({ color: 0xf2ebdd, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 });
    const ebony = new THREE.MeshPhysicalMaterial({ color: 0x1a1612, roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xc9a45c, metalness: 1, roughness: 0.28 });

    const W = 0.46, GAP = 0.035, N = 22;
    const keys: THREE.Mesh[] = [];
    const wGeo = new THREE.BoxGeometry(W - GAP, 0.32, 3.1);
    const bGeo = new THREE.BoxGeometry(0.27, 0.36, 1.9);
    const x0 = -(N * W) / 2 + W / 2;
    const freq = (i: number, semi: number) => C4 * Math.pow(2, (Math.floor(i / 7) * 12 + semi - 12) / 12);

    for (let i = 0; i < N; i++) {
      const n = i % 7;
      const w = new THREE.Mesh(wGeo, ivory);
      w.position.set(x0 + i * W, 0, 0);
      w.castShadow = w.receiveShadow = true;
      w.userData = { base: 0, f: freq(i, NOTES[n]), press: 0 };
      g.add(w);
      keys.push(w);
      if (n !== 2 && n !== 6 && i < N - 1) {
        const b = new THREE.Mesh(bGeo, ebony);
        b.position.set(x0 + i * W + W / 2, 0.22, -0.6);
        b.castShadow = true;
        b.userData = { base: 0.22, f: freq(i, NOTES[n] + 1), press: 0 };
        g.add(b);
        keys.push(b);
      }
    }
    const body = new THREE.Mesh(new THREE.BoxGeometry(N * W + 0.5, 0.5, 1.2), ebony);
    body.position.set(0, 0.3, -2.1);
    body.castShadow = true;
    g.add(body);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(N * W + 0.5, 0.04, 0.05), gold);
    lip.position.set(0, 0.57, -1.48);
    g.add(lip);
    const cheekGeo = new THREE.BoxGeometry(0.25, 0.62, 3.5);
    for (const s of [-1, 1]) {
      const c = new THREE.Mesh(cheekGeo, ebony);
      c.position.set(s * ((N * W) / 2 + 0.13), 0.15, -0.2);
      c.castShadow = true;
      g.add(c);
    }
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: 0x0d0b09, roughness: 0.55, metalness: 0.3 })
    );
    floor.rotation.x = -PI / 2;
    floor.position.y = -0.2;
    floor.receiveShadow = true;
    scene.add(floor);
    g.rotation.set(0, -0.28, 0);

    // gold dust
    const P = 420;
    const pg = new THREE.BufferGeometry();
    const pa = new Float32Array(P * 3);
    for (let i = 0; i < P; i++) {
      pa[i * 3] = (Math.random() - 0.5) * 18;
      pa[i * 3 + 1] = Math.random() * 7;
      pa[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    pg.setAttribute("position", new THREE.BufferAttribute(pa, 3));
    const dust = new THREE.Points(
      pg,
      new THREE.PointsMaterial({ color: 0xe8cf96, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    scene.add(dust);

    const size = () => {
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      if (w / h > 1) {
        cam.position.set(1.2, 5.2, 9.6);
        cam.lookAt(-1.4, -0.2, 0);
        g.scale.setScalar(1);
        g.position.set(2, 0, 0);
      } else {
        cam.position.set(0, 6, 9);
        cam.lookAt(0, -1.5, 0);
        g.scale.setScalar(0.44);
        g.position.set(0, 0, 0);
      }
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();

    let ac: AudioContext | null = null;
    const play = (f: number) => {
      try {
        ac = ac ?? new AudioContext();
        const t = ac.currentTime;
        [1, 2, 3].forEach((h, k) => {
          const o = ac!.createOscillator(), gn = ac!.createGain();
          o.type = k ? "sine" : "triangle";
          o.frequency.value = f * h;
          gn.gain.setValueAtTime(0, t);
          gn.gain.linearRampToValueAtTime(0.16 / (h * h), t + 0.01);
          gn.gain.exponentialRampToValueAtTime(0.0001, t + 2.4 / h);
          o.connect(gn).connect(ac!.destination);
          o.start(t);
          o.stop(t + 2.5);
        });
      } catch {
        /* audio unavailable */
      }
    };

    const ray = new THREE.Raycaster();
    const mp = new THREE.Vector2();
    let mx = 0, my = 0;
    const onMove = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mx = ((e.clientX - b.left) / b.width) * 2 - 1;
      my = ((e.clientY - b.top) / b.height) * 2 - 1;
    };
    const onDown = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mp.set(((e.clientX - b.left) / b.width) * 2 - 1, -(((e.clientY - b.top) / b.height) * 2 - 1));
      ray.setFromCamera(mp, cam);
      const hit = ray.intersectObjects(keys)[0];
      if (hit) {
        hit.object.userData.press = 1;
        play(hit.object.userData.f);
      }
    };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onDown);

    let visible = true;
    const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vis.observe(cv);

    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = (now - start) / 1000;
      for (const k of keys) {
        const u = k.userData;
        const wave = reduce ? 0 : Math.max(0, Math.sin(t * 1.1 - k.position.x * 0.55)) ** 12 * 0.09;
        u.press *= 0.93;
        const d = Math.max(wave, u.press * 0.12);
        k.position.y = u.base - d;
        k.rotation.x = d * 0.35;
      }
      if (!reduce) {
        dust.rotation.y = t * 0.02;
        const p = pg.attributes.position.array as Float32Array;
        for (let i = 1; i < P * 3; i += 3) {
          p[i] += 0.0025;
          if (p[i] > 7) p[i] = 0;
        }
        pg.attributes.position.needsUpdate = true;
        g.rotation.y += (-0.28 + mx * 0.08 - g.rotation.y) * 0.04;
        g.rotation.x += (my * 0.03 - g.rotation.x) * 0.04;
      }
      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      vis.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onDown);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      ac?.close();
    };
  }, []);

  return <canvas ref={canvasRef} className="stage" aria-label="Clavier de piano en 3D, touchez une touche pour l'entendre" />;
}
