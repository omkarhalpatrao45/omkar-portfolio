import { useEffect, useRef } from 'react';
import { dataLandscapeConfig as config } from '../../data/dataLandscape';

type Point = { x: number; y: number };

const rgb = (hex: string) => ({
  r: Number.parseInt(hex.slice(1, 3), 16),
  g: Number.parseInt(hex.slice(3, 5), 16),
  b: Number.parseInt(hex.slice(5, 7), 16),
});

const gridColor = rgb(config.colors.grid);
const highlightColor = rgb(config.colors.highlight);
const ambientColor = rgb(config.colors.ambient);

function rgba(color: { r: number; g: number; b: number }, alpha: number) {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function densityForWidth(width: number) {
  if (width <= 640) return config.gridDensity.mobile;
  if (width <= 1024) return config.gridDensity.tablet;
  return config.gridDensity.desktop;
}

function renderLandscape(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsed: number,
  mouseX: number,
  mouseY: number,
) {
  const { columns, rows } = densityForWidth(width);
  const intensity = config.backgroundIntensity;
  const centerX = width * (0.5 + mouseX * 0.009);
  const horizonY = height * (0.34 + mouseY * 0.006);
  const amplitude = Math.min(height * 0.036, 34) * config.waveAmplitude;
  const phaseTime = elapsed * config.animationSpeed * 0.42;

  const base = context.createLinearGradient(0, 0, 0, height);
  base.addColorStop(0, config.colors.primaryBackground);
  base.addColorStop(0.55, config.colors.primaryBackground);
  base.addColorStop(1, config.colors.secondaryBackground);
  context.globalCompositeOperation = 'source-over';
  context.globalAlpha = 1;
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  const glowRadius = Math.max(width, height) * 0.72;
  const glow = context.createRadialGradient(centerX, horizonY + height * 0.12, 0, centerX, horizonY + height * 0.12, glowRadius);
  glow.addColorStop(0, rgba(ambientColor, 0.14 * intensity * config.glowIntensity * 2));
  glow.addColorStop(0.52, rgba(ambientColor, 0.045 * intensity * config.glowIntensity * 2));
  glow.addColorStop(1, rgba(ambientColor, 0));
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  const pointAt = (columnIndex: number, rowIndex: number): Point => {
    const across = (columnIndex / columns) * 2 - 1;
    const depth = rowIndex / rows;
    const depthCurve = Math.pow(depth, 1.55);
    const spread = width * (0.49 + depthCurve * 0.72) * config.perspectiveStrength;
    const x = centerX + across * spread + mouseX * width * 0.008 * depth;
    const y = horizonY + depthCurve * height * 0.82;
    const phase = across * 7.2 + depth * 5.6 + phaseTime;
    const wave = Math.sin(phase) * amplitude * (0.18 + depth * 0.82)
      + Math.sin(across * 13 - depth * 3.7 - phaseTime * 0.68) * amplitude * 0.22 * depth;
    return { x, y: y + wave };
  };

  context.lineCap = 'round';
  context.lineJoin = 'round';

  for (let row = 0; row <= rows; row += 1) {
    const depth = row / rows;
    const highlighted = row % 5 === 0;
    context.beginPath();
    for (let column = 0; column <= columns; column += 1) {
      const point = pointAt(column, row);
      if (column === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.strokeStyle = rgba(highlighted ? highlightColor : gridColor,
      intensity * (highlighted ? 0.065 + depth * 0.16 : 0.035 + depth * 0.13));
    context.lineWidth = highlighted ? 0.82 + depth * 0.4 : 0.56 + depth * 0.34;
    context.shadowColor = highlighted ? rgba(highlightColor, 0.16 * intensity) : 'transparent';
    context.shadowBlur = highlighted ? 3.5 * intensity : 0;
    context.stroke();
  }

  context.shadowBlur = 0;
  context.shadowColor = 'transparent';
  for (let column = 0; column <= columns; column += 1) {
    const across = (column / columns) * 2 - 1;
    context.beginPath();
    for (let row = 0; row <= rows; row += 1) {
      const point = pointAt(column, row);
      if (row === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    const centerWeight = 1 - Math.min(1, Math.abs(across) * 0.58);
    context.strokeStyle = rgba(gridColor, intensity * (0.06 + centerWeight * 0.055));
    context.lineWidth = 0.62;
    context.stroke();
  }
}

export function DataLandscapeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof CanvasRenderingContext2D === 'undefined') return;

    let context: CanvasRenderingContext2D | null = null;
    try {
      context = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!context) return;

    let width = 0;
    let height = 0;
    let elapsed = 0;
    let frameId = 0;
    let lastFrameTime = 0;
    let isReducedMotion = false;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    const motionQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : undefined;

    const draw = () => {
      if (width <= 0 || height <= 0) return;
      const ratio = Math.min(window.devicePixelRatio || 1, config.maxDevicePixelRatio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      renderLandscape(context!, width, height, isReducedMotion ? 0 : elapsed, mouseX, mouseY);
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const ratio = Math.min(window.devicePixelRatio || 1, config.maxDevicePixelRatio);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      draw();
    };

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameTime = 0;
    };

    const tick = (now: number) => {
      frameId = 0;
      if (document.hidden || isReducedMotion) return;
      const frameDuration = 1000 / config.targetFrameRate;
      if (lastFrameTime === 0 || now - lastFrameTime >= frameDuration) {
        const delta = lastFrameTime === 0 ? 0 : Math.min((now - lastFrameTime) / 1000, 0.06);
        elapsed += delta;
        mouseX += (targetMouseX - mouseX) * config.mouseResponse;
        mouseY += (targetMouseY - mouseY) * config.mouseResponse;
        draw();
        lastFrameTime = now;
      }
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (document.hidden || isReducedMotion || frameId) return;
      frameId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreferenceChange = () => {
      isReducedMotion = motionQuery?.matches ?? false;
      stop();
      if (isReducedMotion) {
        mouseX = 0;
        mouseY = 0;
        draw();
      } else start();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!config.mouseInteraction || isReducedMotion || window.innerWidth <= 760) return;
      targetMouseX = Math.max(-1, Math.min(1, (event.clientX / width - 0.5) * 2));
      targetMouseY = Math.max(-1, Math.min(1, (event.clientY / height - 0.5) * 2));
    };

    isReducedMotion = motionQuery?.matches ?? false;
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery?.addEventListener?.('change', onMotionPreferenceChange);
    start();

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery?.removeEventListener?.('change', onMotionPreferenceChange);
    };
  }, []);

  return <div className="data-landscape-background" aria-hidden="true">
    <canvas ref={canvasRef} className="data-landscape-canvas" />
  </div>;
}
