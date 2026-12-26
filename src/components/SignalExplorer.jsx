import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const MODES = [
  {
    id: 'reactor',
    label: 'Gyro Core',
    caption: 'BACKEND · ARCHITECTURE · PRECISION',
    sub: 'Counter-rotating geodesic lattice & 4-axis armillary rings',
  },
  {
    id: 'harmonics',
    label: 'Wave Field',
    caption: 'APIS · REAL-TIME · THROUGHPUT',
    sub: 'Interactive 3D harmonic surface — hover to ripple',
  },
  {
    id: 'network',
    label: 'Neural Mesh',
    caption: 'DATA · MICROSERVICES · SCALE',
    sub: 'Live self-linking 3D node constellation with orbital drift',
  },
];

const SLIDE_MS = 6000;

/**
 * Advanced interactive Three.js Signal Explorer slider with:
 * - Mode 1: Multi-layered Geodesic Gyroscope Reactor + 4 orbiting brass/navy armillary rings
 * - Mode 2: Dynamic 3D Wave Surface with real-time cursor ripple displacement & vertex color grading
 * - Mode 3: Self-linking 3D Particle Network where edges dynamically form & dissolve by distance
 */
export default function SignalExplorer() {
  const containerRef = useRef(null);
  const modeRef = useRef('reactor');
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cyclePct, setCyclePct] = useState(0);

  const currentMode = MODES[activeIndex];

  useEffect(() => {
    modeRef.current = currentMode.id;
    setCyclePct(0);
  }, [currentMode.id]);

  // Auto-slide progress timer (pauses on hover or manual pause)
  useEffect(() => {
    if (paused || hovered) return undefined;
    const step = 60;
    const id = setInterval(() => {
      setCyclePct((prev) => {
        const next = prev + (step / SLIDE_MS) * 100;
        if (next >= 100) {
          setActiveIndex((i) => (i + 1) % MODES.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => clearInterval(id);
  }, [paused, hovered]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let scene;
    let camera;
    let rafId;
    let resizeObserver;
    let disposed = false;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 350;

      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.3, 6.6);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const pivot = new THREE.Group();
      scene.add(pivot);

      // Shared soft ambient starfield depth around every mode
      const ambCount = 90;
      const ambArr = new Float32Array(ambCount * 3);
      for (let i = 0; i < ambCount; i += 1) {
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const rad = 2.6 + Math.random() * 1.9;
        ambArr[i * 3] = rad * Math.sin(ph) * Math.cos(th);
        ambArr[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
        ambArr[i * 3 + 2] = rad * Math.cos(ph);
      }
      const ambGeo = new THREE.BufferGeometry();
      ambGeo.setAttribute('position', new THREE.BufferAttribute(ambArr, 3));
      const ambPts = new THREE.Points(
        ambGeo,
        new THREE.PointsMaterial({
          color: 0x1e3a6e,
          size: 0.036,
          transparent: true,
          opacity: 0.28,
        }),
      );
      pivot.add(ambPts);

      // ============================================================
      // MODE 1: GYRO CORE (Nested crystal + geodesic + 4 precision rings)
      // ============================================================
      const reactorGroup = new THREE.Group();

      // Inner translucent octahedron core
      const innerGeo = new THREE.OctahedronGeometry(0.88, 0);
      const innerMesh = new THREE.Mesh(
        innerGeo,
        new THREE.MeshBasicMaterial({
          color: 0xdce6f7,
          transparent: true,
          opacity: 0.52,
        }),
      );
      const innerWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(innerGeo),
        new THREE.LineBasicMaterial({ color: 0x9b7e46, transparent: true, opacity: 0.9 }),
      );
      innerMesh.add(innerWire);
      reactorGroup.add(innerMesh);

      // Middle glowing dodecahedron wireframe
      const midGeo = new THREE.DodecahedronGeometry(1.28, 0);
      const midWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(midGeo),
        new THREE.LineBasicMaterial({ color: 0x2855a4, transparent: true, opacity: 0.45 }),
      );
      reactorGroup.add(midWire);

      // Outer geodesic icosahedron lattice + brass vertex beacons
      const icoGeo = new THREE.IcosahedronGeometry(1.7, 1);
      const icoLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(icoGeo),
        new THREE.LineBasicMaterial({ color: 0x1e3a6e, transparent: true, opacity: 0.62 }),
      );
      const icoPts = new THREE.Points(
        icoGeo,
        new THREE.PointsMaterial({ color: 0x9b7e46, size: 0.072, transparent: true, opacity: 0.92 }),
      );
      icoLine.add(icoPts);
      reactorGroup.add(icoLine);

      // 4 tilted precision armillary rings with satellite orbs
      const ringSpecs = [
        { r: 2.15, t: 0.014, color: 0x9b7e46, op: 0.85, rx: Math.PI / 2.5, ry: 0.25, speed: 0.34, sat: 0x1e3a6e },
        { r: 2.38, t: 0.01, color: 0x1e3a6e, op: 0.55, rx: -Math.PI / 3.2, ry: Math.PI / 4, speed: -0.25, sat: 0x9b7e46 },
        { r: 2.6, t: 0.008, color: 0x3b6fd4, op: 0.38, rx: Math.PI / 4.8, ry: -Math.PI / 3.1, speed: 0.19, sat: 0x9b7e46 },
        { r: 1.92, t: 0.009, color: 0x9b7e46, op: 0.48, rx: 0.2, ry: Math.PI / 2.1, speed: -0.4, sat: 0x1e3a6e },
      ];
      const satGeo = new THREE.SphereGeometry(0.068, 16, 16);
      const rings = ringSpecs.map((spec) => {
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(spec.r, spec.t, 12, 112),
          new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.op }),
        );
        mesh.rotation.set(spec.rx, spec.ry, 0);
        const orb = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: spec.sat }));
        orb.position.set(spec.r, 0, 0);
        mesh.add(orb);
        const orb2 = new THREE.Mesh(
          new THREE.SphereGeometry(0.04, 12, 12),
          new THREE.MeshBasicMaterial({ color: spec.color }),
        );
        orb2.position.set(-spec.r, 0, 0);
        mesh.add(orb2);
        reactorGroup.add(mesh);
        return { mesh, spec };
      });
      pivot.add(reactorGroup);

      // ============================================================
      // MODE 2: WAVE FIELD (Real-time interactive 3D harmonic surface)
      // ============================================================
      const waveGroup = new THREE.Group();
      const segX = 32;
      const segZ = 22;
      const waveGeo = new THREE.PlaneGeometry(5.8, 3.8, segX, segZ);
      waveGeo.rotateX(-Math.PI / 2.55);

      const waveVertexCount = waveGeo.attributes.position.count;
      const waveBaseY = new Float32Array(waveVertexCount);
      const waveColors = new Float32Array(waveVertexCount * 3);
      for (let i = 0; i < waveVertexCount; i += 1) {
        waveBaseY[i] = waveGeo.attributes.position.getY(i);
      }
      waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

      const waveWire = new THREE.Mesh(
        waveGeo,
        new THREE.MeshBasicMaterial({
          vertexColors: true,
          wireframe: true,
          transparent: true,
          opacity: 0.48,
        }),
      );
      const wavePts = new THREE.Points(
        waveGeo,
        new THREE.PointsMaterial({
          vertexColors: true,
          size: 0.085,
          transparent: true,
          opacity: 0.92,
        }),
      );
      waveGroup.add(waveWire, wavePts);
      waveGroup.position.y = -0.15;
      waveGroup.visible = false;
      pivot.add(waveGroup);

      const colLow = new THREE.Color('#1E3A6E');
      const colMid = new THREE.Color('#3B6FD4');
      const colHigh = new THREE.Color('#9B7E46');
      const tmpColor = new THREE.Color();

      // ============================================================
      // MODE 3: NEURAL MESH (Dynamic self-linking 3D constellation)
      // ============================================================
      const networkGroup = new THREE.Group();
      const nCount = 58;
      const nPositions = new Float32Array(nCount * 3);
      const nVel = [];
      for (let i = 0; i < nCount; i += 1) {
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const rad = 0.8 + Math.random() * 1.65;
        nPositions[i * 3] = rad * Math.sin(ph) * Math.cos(th);
        nPositions[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
        nPositions[i * 3 + 2] = rad * Math.cos(ph);
        nVel.push({
          x: (Math.random() - 0.5) * 0.0085,
          y: (Math.random() - 0.5) * 0.0085,
          z: (Math.random() - 0.5) * 0.0085,
        });
      }
      const nGeo = new THREE.BufferGeometry();
      nGeo.setAttribute('position', new THREE.BufferAttribute(nPositions, 3));
      const nPts = new THREE.Points(
        nGeo,
        new THREE.PointsMaterial({
          color: 0x1e3a6e,
          size: 0.115,
          transparent: true,
          opacity: 0.92,
        }),
      );

      // Pre-allocate dynamic segments buffer
      const maxLinks = (nCount * (nCount - 1)) / 2;
      const lPositions = new Float32Array(maxLinks * 6);
      const lColors = new Float32Array(maxLinks * 6);
      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.BufferAttribute(lPositions, 3));
      lGeo.setAttribute('color', new THREE.BufferAttribute(lColors, 3));
      const lMesh = new THREE.LineSegments(
        lGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.72,
        }),
      );

      const shellHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.4, 0.008, 10, 100),
        new THREE.MeshBasicMaterial({ color: 0x9b7e46, transparent: true, opacity: 0.45 }),
      );
      shellHalo.rotation.x = Math.PI / 2.6;

      networkGroup.add(lMesh, nPts, shellHalo);
      networkGroup.visible = false;
      pivot.add(networkGroup);

      // Pointer parallax + interactive wave excitation
      let targetRX = 0;
      let targetRY = 0;
      let pointerNX = 0;
      let pointerNZ = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragOffsetY = 0;
      let dragOffsetX = 0;

      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        pointerNX = nx * 5.2;
        pointerNZ = ny * 3.4;

        if (isDragging) {
          dragOffsetY += (e.clientX - dragStartX) * 0.008;
          dragOffsetX += (e.clientY - dragStartY) * 0.006;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        } else {
          targetRX = ny * 0.48;
          targetRY = nx * 0.65;
        }
      };

      const onPointerDown = (e) => {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      };
      const onPointerUp = () => {
        isDragging = false;
      };
      const onPointerLeave = () => {
        isDragging = false;
        targetRX = 0;
        targetRY = 0;
        pointerNX = 0;
        pointerNZ = 0;
      };

      container.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      container.addEventListener('pointerleave', onPointerLeave);

      resizeObserver = new ResizeObserver(() => {
        if (!container || disposed) return;
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 350;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();

      const animate = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        const mode = modeRef.current;

        reactorGroup.visible = mode === 'reactor';
        waveGroup.visible = mode === 'harmonics';
        networkGroup.visible = mode === 'network';

        ambPts.rotation.y = -t * 0.05;

        if (mode === 'reactor') {
          innerMesh.rotation.y = -t * 0.55;
          innerMesh.rotation.x = t * 0.32;
          const pulse = 1 + Math.sin(t * 2.2) * 0.06;
          innerMesh.scale.setScalar(pulse);
          midWire.rotation.y = t * 0.28;
          midWire.rotation.z = -t * 0.18;
          icoLine.rotation.y = t * 0.18;
          icoLine.rotation.x = t * 0.09;
          rings.forEach(({ mesh, spec }) => {
            mesh.rotation.z = t * spec.speed;
          });
        } else if (mode === 'harmonics') {
          const pos = waveGeo.attributes.position.array;
          const col = waveGeo.attributes.color.array;
          for (let i = 0; i < waveVertexCount; i += 1) {
            const x = pos[i * 3];
            const z = pos[i * 3 + 2];
            const distCursor = Math.hypot(x - pointerNX, z - pointerNZ);
            const ripple = Math.exp(-distCursor * distCursor * 0.55) * Math.sin(distCursor * 3.5 - t * 4.5) * 0.45;
            const h =
              Math.sin(x * 1.15 + t * 1.65) * 0.34 +
              Math.cos(z * 1.35 - t * 1.25) * 0.28 +
              ripple;
            pos[i * 3 + 1] = waveBaseY[i] + h;

            const norm = Math.min(1, Math.max(0, (h + 0.65) / 1.35));
            if (norm < 0.55) {
              tmpColor.lerpColors(colLow, colMid, norm / 0.55);
            } else {
              tmpColor.lerpColors(colMid, colHigh, (norm - 0.55) / 0.45);
            }
            col[i * 3] = tmpColor.r;
            col[i * 3 + 1] = tmpColor.g;
            col[i * 3 + 2] = tmpColor.b;
          }
          waveGeo.attributes.position.needsUpdate = true;
          waveGeo.attributes.color.needsUpdate = true;
          waveGroup.rotation.y = Math.sin(t * 0.22) * 0.18;
        } else {
          // Update dynamic node positions within sphere bound
          const pArr = nGeo.attributes.position.array;
          const lArr = lGeo.attributes.position.array;
          const lcArr = lGeo.attributes.color.array;

          for (let i = 0; i < nCount; i += 1) {
            let x = pArr[i * 3] + nVel[i].x;
            let y = pArr[i * 3 + 1] + nVel[i].y;
            let z = pArr[i * 3 + 2] + nVel[i].z;
            const d = Math.hypot(x, y, z);
            if (d > 2.28 || d < 0.45) {
              nVel[i].x *= -1;
              nVel[i].y *= -1;
              nVel[i].z *= -1;
              x = pArr[i * 3] + nVel[i].x;
              y = pArr[i * 3 + 1] + nVel[i].y;
              z = pArr[i * 3 + 2] + nVel[i].z;
            }
            pArr[i * 3] = x;
            pArr[i * 3 + 1] = y;
            pArr[i * 3 + 2] = z;
          }

          let ptr = 0;
          const maxDist = 1.18;
          for (let i = 0; i < nCount; i += 1) {
            for (let j = i + 1; j < nCount; j += 1) {
              const dx = pArr[i * 3] - pArr[j * 3];
              const dy = pArr[i * 3 + 1] - pArr[j * 3 + 1];
              const dz = pArr[i * 3 + 2] - pArr[j * 3 + 2];
              const dist = Math.hypot(dx, dy, dz);
              if (dist < maxDist) {
                const alpha = 1 - dist / maxDist;
                tmpColor.lerpColors(colLow, colHigh, alpha);
                lArr[ptr] = pArr[i * 3];
                lArr[ptr + 1] = pArr[i * 3 + 1];
                lArr[ptr + 2] = pArr[i * 3 + 2];
                lArr[ptr + 3] = pArr[j * 3];
                lArr[ptr + 4] = pArr[j * 3 + 1];
                lArr[ptr + 5] = pArr[j * 3 + 2];
                lcArr[ptr] = tmpColor.r;
                lcArr[ptr + 1] = tmpColor.g;
                lcArr[ptr + 2] = tmpColor.b;
                lcArr[ptr + 3] = tmpColor.r;
                lcArr[ptr + 4] = tmpColor.g;
                lcArr[ptr + 5] = tmpColor.b;
                ptr += 6;
              }
            }
          }
          lGeo.setDrawRange(0, ptr / 3);
          nGeo.attributes.position.needsUpdate = true;
          lGeo.attributes.position.needsUpdate = true;
          lGeo.attributes.color.needsUpdate = true;
          networkGroup.rotation.y = t * 0.14;
          shellHalo.rotation.z = -t * 0.18;
        }

        // Smooth damping combining pointer tilt + drag offset
        pivot.rotation.x += (targetRX + dragOffsetX - pivot.rotation.x) * 0.06;
        pivot.rotation.y += (targetRY + dragOffsetY - pivot.rotation.y) * 0.06;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        resizeObserver?.disconnect();
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('pointerleave', onPointerLeave);
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        renderer.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  const prevSlide = () =>
    setActiveIndex((i) => (i - 1 + MODES.length) % MODES.length);
  const nextSlide = () => setActiveIndex((i) => (i + 1) % MODES.length);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="folio-corners border-y border-[#BDB6A8] bg-[#FDFCFA]/60 px-4 sm:px-5 py-4 flex flex-col justify-between h-full"
    >
      {/* Top mono line + mode selector tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDD8CE]">
        <span className="mono-label text-[10px] text-[#9B7E46] font-medium flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A6E] animate-pulse" />
          SIGNAL EXPLORER · 0{activeIndex + 1}/0{MODES.length}
        </span>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="3D visual modes">
          {MODES.map((m, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIndex(i)}
                className={`px-2.5 py-1 mono-label text-[9.5px] border transition-all ${
                  active
                    ? 'bg-[#1E3A6E] border-[#1E3A6E] text-white'
                    : 'bg-[#FDFCFA] border-[#DDD8CE] text-[#4F4B44] hover:border-[#1E3A6E] hover:text-[#1E3A6E]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Auto-slide hairline progress bar */}
      <div className="h-[2px] w-full bg-[#DDD8CE]/70 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#1E3A6E] to-[#9B7E46] transition-[width] duration-75"
          style={{ width: `${cyclePct}%` }}
        />
      </div>

      {/* Advanced Interactive Three.js WebGL Stage */}
      <div
        className="relative my-3 h-[290px] sm:h-[340px] w-full overflow-hidden border border-[#DDD8CE]/70"
        style={{
          background:
            'radial-gradient(circle at center, rgba(30,58,110,0.095) 0%, rgba(155,126,70,0.05) 42%, rgba(248,245,238,0.4) 76%)',
        }}
      >
        <div
          ref={containerRef}
          aria-label={`Interactive Three.js ${currentMode.label} visualization`}
          role="img"
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Subtle HUD telemetry badges */}
        <div className="pointer-events-none absolute top-2.5 left-3 mono-label text-[9px] text-[#1E3A6E] bg-[#FDFCFA]/90 border border-[#DDD8CE] px-2 py-0.5">
          DRAG OR HOVER TO INTERACT
        </div>
        <div className="pointer-events-none absolute top-2.5 right-3 mono-label text-[9px] text-[#9B7E46] bg-[#FDFCFA]/90 border border-[#DDD8CE] px-2 py-0.5">
          WEBGL · 60 FPS
        </div>

        <div className="pointer-events-none absolute bottom-2.5 inset-x-3 text-center">
          <span className="inline-block font-mono text-[9.5px] tracking-[0.26em] uppercase text-[#1E3A6E] bg-[#FDFCFA]/80 px-2.5 py-0.5">
            {currentMode.caption}
          </span>
        </div>
      </div>

      {/* Bottom controls & subtitle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DDD8CE]">
        <p className="text-[11px] text-[#4F4B44] truncate max-w-[65%]">
          {currentMode.sub}
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous 3D mode"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#DDD8CE] bg-[#FDFCFA] text-[#1E3A6E] hover:bg-[#1E3A6E] hover:text-white hover:border-[#1E3A6E] transition-colors"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slider' : 'Pause slider'}
            className="inline-flex h-7 w-7 items-center justify-center border border-[#DDD8CE] bg-[#FDFCFA] text-[#1E3A6E] hover:bg-[#1E3A6E] hover:text-white hover:border-[#1E3A6E] transition-colors"
          >
            {paused ? (
              <Play className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next 3D mode"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#DDD8CE] bg-[#FDFCFA] text-[#1E3A6E] hover:bg-[#1E3A6E] hover:text-white hover:border-[#1E3A6E] transition-colors"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
