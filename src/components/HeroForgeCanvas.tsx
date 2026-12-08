import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  hue: 'blue' | 'cyan' | 'violet';
}

function createGeodesicMesh(): { vertices: Point3D[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts: Point3D[] = [
    { x: -1, y: t, z: 0 },
    { x: 1, y: t, z: 0 },
    { x: -1, y: -t, z: 0 },
    { x: 1, y: -t, z: 0 },
    { x: 0, y: -1, z: t },
    { x: 0, y: 1, z: t },
    { x: 0, y: -1, z: -t },
    { x: 0, y: 1, z: -t },
    { x: t, y: 0, z: -1 },
    { x: t, y: 0, z: 1 },
    { x: -t, y: 0, z: -1 },
    { x: -t, y: 0, z: 1 },
  ];

  const normalize = (p: Point3D): Point3D => {
    const len = Math.hypot(p.x, p.y, p.z) || 1;
    return { x: p.x / len, y: p.y / len, z: p.z / len };
  };

  const baseVerts = rawVerts.map(normalize);
  const faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const vertices: Point3D[] = [...baseVerts];
  const midpointCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}-${i2}` : `${i2}-${i1}`;
    const existing = midpointCache.get(key);
    if (existing !== undefined) return existing;
    const p1 = vertices[i1];
    const p2 = vertices[i2];
    const mid = normalize({
      x: (p1.x + p2.x) / 2,
      y: (p1.y + p2.y) / 2,
      z: (p1.z + p2.z) / 2,
    });
    const idx = vertices.length;
    vertices.push(mid);
    midpointCache.set(key, idx);
    return idx;
  };

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([a, b]);
    }
  };

  for (const [a, b, c] of faces) {
    const ab = getMidpoint(a, b);
    const bc = getMidpoint(b, c);
    const ca = getMidpoint(c, a);
    addEdge(a, ab); addEdge(ab, b);
    addEdge(b, bc); addEdge(bc, c);
    addEdge(c, ca); addEdge(ca, a);
    addEdge(ab, bc); addEdge(bc, ca); addEdge(ca, ab);
  }

  return { vertices, edges };
}

export function HeroForgeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { vertices, edges } = createGeodesicMesh();
    const isNarrow = window.innerWidth < 640;
    const particleCount = isNarrow ? 22 : 38;

    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.28 + Math.random() * 0.52;
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.0022,
        vy: (Math.random() - 0.5) * 0.0022,
        vz: (Math.random() - 0.5) * 0.0022,
        size: 1.2 + Math.random() * 1.4,
        hue: idx % 3 === 0 ? 'cyan' : idx % 3 === 1 ? 'blue' : 'violet',
      };
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let rotY = 0.4;
    let rotX = 0.25;
    let frameId = 0;
    let isVisible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerX = Math.max(-1.2, Math.min(1.2, nx));
      pointerY = Math.max(-1.2, Math.min(1.2, ny));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const rotatePoint = (p: Point3D, ax: number, ay: number): Point3D => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const render = (time: number) => {
      if (!isVisible || document.hidden) {
        frameId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.27;
      const fov = 3.2;

      if (!reduced) {
        smoothX += (pointerX - smoothX) * 0.05;
        smoothY += (pointerY - smoothY) * 0.05;
        rotY += 0.0028 + smoothX * 0.005;
        rotX += 0.0012 + smoothY * 0.0035;
      }

      const glowX = cx + smoothX * 32;
      const glowY = cy + smoothY * 32;
      const radial = ctx.createRadialGradient(glowX, glowY, 10, cx, cy, radius * 1.9);
      radial.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      radial.addColorStop(0.45, 'rgba(59, 130, 246, 0.1)');
      radial.addColorStop(0.75, 'rgba(139, 92, 246, 0.05)');
      radial.addColorStop(1, 'rgba(7, 8, 13, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      const drawOrbitRing = (
        scale: number,
        tiltX: number,
        tiltY: number,
        strokeStyle: string,
        dashed: boolean
      ) => {
        ctx.save();
        ctx.beginPath();
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const angle = (i / steps) * Math.PI * 2;
          const pt = rotatePoint(
            { x: Math.cos(angle) * scale, y: Math.sin(angle) * scale, z: 0 },
            tiltX + smoothY * 0.18,
            tiltY + smoothX * 0.18
          );
          const persp = fov / (fov - pt.z);
          const sx = cx + pt.x * radius * persp;
          const sy = cy + pt.y * radius * persp;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        if (dashed) ctx.setLineDash([4, 7]);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      };

      const pulse = reduced ? 0 : Math.sin(time * 0.0007) * 0.1;
      drawOrbitRing(1.38, 1.18 + pulse, 0.35 + rotY * 0.25, 'rgba(56, 189, 248, 0.2)', true);
      drawOrbitRing(1.56, -0.92, -0.45 - rotY * 0.18, 'rgba(139, 92, 246, 0.2)', false);

      const projected = vertices.map((v) => {
        const r = rotatePoint(v, rotX, rotY);
        const persp = fov / (fov - r.z);
        return {
          x: cx + r.x * radius * persp,
          y: cy + r.y * radius * persp,
          z: r.z,
        };
      });

      const sortedEdges = edges
        .map(([a, b]) => ({
          a,
          b,
          depth: (projected[a].z + projected[b].z) / 2,
        }))
        .sort((e1, e2) => e1.depth - e2.depth);

      for (const edge of sortedEdges) {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        const depthNorm = Math.max(0, Math.min(1, (edge.depth + 1) / 2));
        const alpha = 0.1 + depthNorm * 0.5;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle =
          depthNorm > 0.6
            ? `rgba(56, 189, 248, ${alpha})`
            : depthNorm > 0.35
            ? `rgba(59, 130, 246, ${alpha})`
            : `rgba(139, 92, 246, ${alpha})`;
        ctx.lineWidth = 0.75 + depthNorm * 0.8;
        ctx.stroke();
      }

      for (const p of projected) {
        const depthNorm = Math.max(0, Math.min(1, (p.z + 1) / 2));
        if (depthNorm < 0.25) continue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + depthNorm * 1.4, 0, Math.PI * 2);
        ctx.fillStyle =
          depthNorm > 0.72
            ? `rgba(224, 242, 254, ${0.4 + depthNorm * 0.5})`
            : `rgba(96, 165, 250, ${0.25 + depthNorm * 0.4})`;
        ctx.fill();
      }

      const coreScale = 0.42;
      const corePts: Point3D[] = [
        { x: 0, y: coreScale, z: 0 },
        { x: 0, y: -coreScale, z: 0 },
        { x: coreScale, y: 0, z: 0 },
        { x: -coreScale, y: 0, z: 0 },
        { x: 0, y: 0, z: coreScale },
        { x: 0, y: 0, z: -coreScale },
      ].map((p) => {
        const r = rotatePoint(p, -rotX * 1.4, -rotY * 1.5);
        const persp = fov / (fov - r.z);
        return {
          x: cx + r.x * radius * persp,
          y: cy + r.y * radius * persp,
          z: r.z,
        };
      });

      const coreEdges: [number, number][] = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2],
      ];

      for (const [i, j] of coreEdges) {
        ctx.beginPath();
        ctx.moveTo(corePts[i].x, corePts[i].y);
        ctx.lineTo(corePts[j].x, corePts[j].y);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      const projParticles = particles.map((pt) => {
        if (!reduced) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.z += pt.vz;
          const dist = Math.hypot(pt.x, pt.y, pt.z);
          if (dist > 1.85 || dist < 1.15) {
            pt.vx *= -1;
            pt.vy *= -1;
            pt.vz *= -1;
          }
        }
        const r = rotatePoint(pt, rotX * 0.5, rotY * 0.5);
        const persp = fov / (fov - r.z);
        return {
          sx: cx + r.x * radius * persp,
          sy: cy + r.y * radius * persp,
          z: r.z,
          size: pt.size,
          hue: pt.hue,
        };
      });

      for (let i = 0; i < projParticles.length; i++) {
        const a = projParticles[i];
        for (let j = i + 1; j < projParticles.length; j++) {
          const b = projParticles[j];
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < 64) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - d / 64) * 0.2})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      for (const p of projParticles) {
        const alpha = Math.max(0.25, Math.min(0.88, (p.z + 1.5) / 3));
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === 'cyan'
            ? `rgba(34, 211, 238, ${alpha})`
            : p.hue === 'violet'
            ? `rgba(167, 139, 250, ${alpha})`
            : `rgba(96, 165, 250, ${alpha})`;
        ctx.fill();
      }

      if (!reduced) {
        frameId = requestAnimationFrame(render);
      }
    };

    const startLoop = () => {
      if (reduced) {
        render(0);
      } else if (!frameId && isVisible && !document.hidden) {
        frameId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D TechForge geometric structure"
    />
  );
}

export default HeroForgeCanvas;
