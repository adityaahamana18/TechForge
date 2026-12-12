import { useEffect, useRef } from 'react';

const codeFragments = [
  'const forge = () => build();',
  '01001101 01001001 01010100 01010011',
  'import { ideas } from "community";',
  '0x00F0FF // keep building',
  'while (curious) learn();',
  'git commit -m "first build"',
];

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -1000, y: -1000 };
    const isMobile = window.matchMedia('(max-width: 640px)');
    let width = 0;
    let height = 0;
    let frameId = 0;
    let nodes: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    let rain: Array<{ x: number; y: number; speed: number; text: string }> = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.ceil(width / 30);
      rain = Array.from({ length: columns }, (_, index) => ({
        x: index * 30 + Math.random() * 12,
        y: Math.random() * height,
        speed: 0.25 + Math.random() * 0.55,
        text: codeFragments[Math.floor(Math.random() * codeFragments.length)],
      }));
      const nodeCount = isMobile.matches ? 22 : Math.min(58, Math.floor(width / 22));
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
      draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.font = '10px "JetBrains Mono", monospace';
      context.textBaseline = 'top';

      rain.forEach((column) => {
        context.fillStyle = 'rgba(0, 229, 255, 0.06)';
        context.fillText(column.text, column.x, column.y);
        if (!reducedMotion) {
          column.y += column.speed;
          if (column.y > height + 40) {
            column.y = -20 - Math.random() * 100;
            column.text = codeFragments[Math.floor(Math.random() * codeFragments.length)];
          }
        }
      });

      nodes.forEach((node, index) => {
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        const mouseDistance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        const glow = mouseDistance < 150 ? 0.2 : 0.1;
        context.beginPath();
        context.arc(node.x, node.y, mouseDistance < 150 ? 1.8 : 1.2, 0, Math.PI * 2);
        context.fillStyle = `rgba(0, 240, 255, ${glow})`;
        context.fill();

        for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
          const other = nodes[otherIndex];
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance > 128) continue;

          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(114, 144, 166, ${(1 - distance / 128) * 0.08})`;
          context.lineWidth = 0.7;
          context.stroke();
        }

        if (mouseDistance < 145) {
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(pointer.x, pointer.y);
          context.strokeStyle = `rgba(124, 92, 255, ${(1 - mouseDistance / 145) * 0.16})`;
          context.stroke();
        }
      });

      if (!reducedMotion && !document.hidden) frameId = window.requestAnimationFrame(draw);
    };

    const handlePointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const handleVisibility = () => {
      window.cancelAnimationFrame(frameId);
      if (!document.hidden) frameId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    resize();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div className="ambient-background" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-grid" />
      <div className="ambient-scanlines" />
      <div className="ambient-vignette" />
    </div>
  );
}

export function SystemMonitor() {
  const panelRef = useRef<HTMLDivElement>(null);
  const dataRef = useRef({ cpu: 38, ram: 62, packets: 1842, logIndex: 0 });

  useEffect(() => {
    const logs = [
      { type: 'INFO', message: 'forge.session active domains=7' },
      { type: 'SUCCESS', message: 'project.preview ready service=web' },
      { type: 'WARN', message: 'build.queue waiting tasks=2' },
      { type: 'INFO', message: 'api.health status=ok region=local' },
    ];
    let timer = 0;

    const update = () => {
      if (!document.hidden && panelRef.current) {
        const data = dataRef.current;
        data.cpu = Math.max(12, Math.min(87, data.cpu + (Math.random() - 0.48) * 15));
        data.ram = Math.max(34, Math.min(92, data.ram + (Math.random() - 0.5) * 7));
        data.packets += 1 + Math.floor(Math.random() * 4);
        data.logIndex = (data.logIndex + 1) % logs.length;

        panelRef.current.style.setProperty('--cpu-level', `${data.cpu}%`);
        panelRef.current.style.setProperty('--ram-level', `${data.ram}%`);
        const cpuValue = panelRef.current.querySelector('[data-cpu-value]');
        const ramValue = panelRef.current.querySelector('[data-ram-value]');
        const packetValue = panelRef.current.querySelector('[data-packet-value]');
        const log = panelRef.current.querySelector('[data-live-log]');
        const bars = panelRef.current.querySelectorAll<HTMLElement>('.monitor-graph i');
        const currentLog = logs[data.logIndex];
        if (cpuValue) cpuValue.textContent = `${Math.round(data.cpu)}%`;
        if (ramValue) ramValue.textContent = `${Math.round(data.ram)}%`;
        if (packetValue) packetValue.textContent = data.packets.toLocaleString();
        bars.forEach((bar) => bar.style.setProperty('--bar-height', `${18 + Math.random() * 76}%`));
        if (log) {
          const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
          log.textContent = `${timestamp} ${currentLog.type} ${currentLog.message}`;
          log.setAttribute('data-level', currentLog.type.toLowerCase());
        }
      }
    };
    timer = window.setInterval(update, 1250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside ref={panelRef} className="system-monitor" aria-label="Simulated system activity">
      <div className="monitor-heading">
        <span className="monitor-live"><i /> SIMULATED / LIVE</span>
        <span className="monitor-clock">SYS.01</span>
      </div>
      <div className="monitor-metrics">
        <div>
          <span>CPU</span>
          <strong data-cpu-value>38%</strong>
          <i className="monitor-meter cpu-meter" />
        </div>
        <div>
          <span>MEM</span>
          <strong data-ram-value>62%</strong>
          <i className="monitor-meter ram-meter" />
        </div>
      </div>
      <div className="monitor-graph" aria-hidden="true">
        {Array.from({ length: 22 }, (_, index) => (
          <i key={index} style={{ '--bar-height': `${18 + ((index * 17) % 70)}%` } as React.CSSProperties} />
        ))}
      </div>
      <div className="monitor-log-window" aria-hidden="true">
        <div className="monitor-log" data-live-log data-level="info">
          2026-12-13 10:42:07 INFO forge.session active domains=7
        </div>
      </div>
      <div className="monitor-packets">
        <span>PACKETS</span>
        <strong data-packet-value>1,842</strong>
        <span className="monitor-pulse" aria-hidden="true" />
      </div>
    </aside>
  );
}
