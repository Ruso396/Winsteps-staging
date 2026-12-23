import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Subtle, low-opacity Three.js ambient field for the pure white "ABOUT WINSTEPS" editorial hero.
 * Renders a delicate wireframe geometry + drifting particle/constellation nodes in #042ea8 / #0645ff
 * reacting gently to pointer movement and scroll. Falls back cleanly under prefers-reduced-motion
 * or when WebGL is unavailable.
 */
export function AboutAmbientField() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFallback(true);
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Subtle architectural wireframe orb positioned behind the right media column
    const orbGroup = new THREE.Group();
    orbGroup.position.set(3.4, 0.15, -1.5);
    worldGroup.add(orbGroup);

    const icoGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0x042ea8,
      transparent: true,
      opacity: 0.12,
    });
    const icoWire = new THREE.LineSegments(icoEdges, icoMat);
    orbGroup.add(icoWire);

    const innerGeo = new THREE.OctahedronGeometry(2.05, 1);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x0645ff,
      transparent: true,
      opacity: 0.08,
    });
    const innerWire = new THREE.LineSegments(innerEdges, innerMat);
    orbGroup.add(innerWire);

    // Delicate orbital rings framing the media margin
    const ringGeo1 = new THREE.TorusGeometry(4.15, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x042ea8,
      transparent: true,
      opacity: 0.11,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0);
    orbGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.85, 0.01, 8, 112);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x0645ff,
      transparent: true,
      opacity: 0.075,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.24, 0.2);
    orbGroup.add(ring2);

    // 2. Sparse drifting particle constellation across the hero canvas
    const nodeCount = 46;
    const basePositions = new Float32Array(nodeCount * 3);
    const livePositions = new Float32Array(nodeCount * 3);
    const phases = new Float32Array(nodeCount);
    const speeds = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      // Bias slightly toward the right side & outer edges so left copy stays crisp
      const spreadX = (Math.random() - 0.38) * 16;
      const spreadY = (Math.random() - 0.5) * 7.6;
      const spreadZ = -3.8 + Math.random() * 4.4;
      basePositions[i * 3] = spreadX;
      basePositions[i * 3 + 1] = spreadY;
      basePositions[i * 3 + 2] = spreadZ;
      livePositions[i * 3] = spreadX;
      livePositions[i * 3 + 1] = spreadY;
      livePositions[i * 3 + 2] = spreadZ;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.28 + Math.random() * 0.42;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(livePositions, 3));

    // Soft circular particle sprite via tiny canvas texture
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(16, 16, 2, 16, 16, 15);
      grad.addColorStop(0, 'rgba(4, 46, 168, 1)');
      grad.addColorStop(0.55, 'rgba(6, 69, 255, 0.45)');
      grad.addColorStop(1, 'rgba(6, 69, 255, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 32, 32);
    }
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const pointsMat = new THREE.PointsMaterial({
      map: spriteTex,
      size: 0.26,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    worldGroup.add(points);

    // Subtle hairline links between nearby nodes
    const maxSegments = 70;
    const lineCoords = new Float32Array(maxSegments * 6);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.BufferAttribute(lineCoords, 3));
    linkGeo.setDrawRange(0, 0);
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x042ea8,
      transparent: true,
      opacity: 0.08,
    });
    const links = new THREE.LineSegments(linkGeo, linkMat);
    worldGroup.add(links);

    const targetPointer = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;
    let contextLost = false;
    let rafId = 0;
    let inView = true;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the orb framed nicely on narrow mobile vs wide desktop
      if (w < 768) {
        orbGroup.position.set(0.2, -1.5, -3.2);
        orbGroup.scale.setScalar(0.76);
      } else {
        orbGroup.position.set(3.5, 0.1, -1.4);
        orbGroup.scale.setScalar(1.0);
      }
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const progress = Math.min(1.5, Math.max(-0.5, -rect.top / Math.max(rect.height, 1)));
      targetScroll = progress;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      setFallback(true);
    };

    const onContextRestored = () => {
      contextLost = false;
      setFallback(false);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);
    onScroll();

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (contextLost || !inView) return;

      const t = clock.getElapsedTime();
      pointer.x += (targetPointer.x - pointer.x) * 0.04;
      pointer.y += (targetPointer.y - pointer.y) * 0.04;
      smoothScroll += (targetScroll - smoothScroll) * 0.05;

      // Gentle ambient rotation & pointer/scroll parallax
      orbGroup.rotation.y = t * 0.09 + pointer.x * 0.22 + smoothScroll * 0.45;
      orbGroup.rotation.x = t * 0.045 - pointer.y * 0.14 + smoothScroll * 0.18;
      innerWire.rotation.y = -t * 0.14;
      ring1.rotation.z = t * 0.07;
      ring2.rotation.z = -t * 0.05;

      worldGroup.position.x = pointer.x * 0.24;
      worldGroup.position.y = pointer.y * 0.16 - smoothScroll * 0.55;

      // Update drifting node positions
      const posAttr = pointsGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < nodeCount; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const ph = phases[i];
        const sp = speeds[i];
        livePositions[i * 3] = bx + Math.sin(t * sp + ph) * 0.28;
        livePositions[i * 3 + 1] = by + Math.cos(t * sp * 0.85 + ph) * 0.24;
        livePositions[i * 3 + 2] = bz + Math.sin(t * sp * 0.6 + ph * 1.3) * 0.18;
      }
      posAttr.needsUpdate = true;

      // Rebuild faint proximity links
      let segCount = 0;
      const maxDistSq = 2.9 * 2.9;
      for (let i = 0; i < nodeCount && segCount < maxSegments; i++) {
        const ax = livePositions[i * 3];
        const ay = livePositions[i * 3 + 1];
        const az = livePositions[i * 3 + 2];
        for (let j = i + 1; j < nodeCount && segCount < maxSegments; j++) {
          const dx = ax - livePositions[j * 3];
          const dy = ay - livePositions[j * 3 + 1];
          const dz = az - livePositions[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < maxDistSq) {
            const idx = segCount * 6;
            lineCoords[idx] = ax;
            lineCoords[idx + 1] = ay;
            lineCoords[idx + 2] = az;
            lineCoords[idx + 3] = livePositions[j * 3];
            lineCoords[idx + 4] = livePositions[j * 3 + 1];
            lineCoords[idx + 5] = livePositions[j * 3 + 2];
            segCount++;
          }
        }
      }
      linkGeo.setDrawRange(0, segCount * 2);
      (linkGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      icoGeo.dispose();
      icoEdges.dispose();
      icoMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      spriteTex.dispose();
      linkGeo.dispose();
      linkMat.dispose();

      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[480px] h-[480px] opacity-[0.09]"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="200" r="170" stroke="#042ea8" strokeWidth="1" />
          <circle cx="200" cy="200" r="126" stroke="#0645ff" strokeWidth="1" strokeDasharray="6 8" />
          <ellipse
            cx="200"
            cy="200"
            rx="185"
            ry="72"
            transform="rotate(-22 200 200)"
            stroke="#042ea8"
            strokeWidth="1"
          />
          <circle cx="112" cy="96" r="4" fill="#042ea8" />
          <circle cx="298" cy="148" r="3.5" fill="#0645ff" />
          <circle cx="242" cy="312" r="4" fill="#042ea8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
