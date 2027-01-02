"use client";

import { useEffect, useRef } from "react";

interface WaveLayer {
  points: { x: number; y: number; vy: number }[];
  colorIndex: number;
  baseY: number;
  amplitude: number;
  frequency: number;
  phase: number;
  phaseSpeed: number;
}

const numPoints = 50 as const;
const lightColors = [
  "rgba(0, 191, 255, 0.5)",
  "rgba(0, 191, 255, 0.6)",
  "rgba(255, 255, 255, 1)",
  "rgba(247, 126, 45, 0.8)",
  "rgba(247, 126, 45, 0.7)",
  "rgba(247, 126, 45, 0.6)",
  "rgba(247, 126, 45, 0.5)",
] as const;

const darkColors = [
  "rgba(50, 55, 74, 0.9)",
  "rgba(50, 55, 74, 1)",
  "rgba(89, 79, 99, 1)",
  "rgba(0, 0, 0, 0.6)",
  "rgba(89, 79, 99, 0.9)",
  "rgba(89, 79, 99, 0.8)",
  "rgba(89, 79, 99, 0.7)",
] as const;

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const mouse = { x: 0, y: 0 };
    let layers: WaveLayer[] = [];
    let isDark = document.documentElement.classList.contains("dark");

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { desynchronized: true });
    if (!ctx) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionPreference.matches;
    let animationId: number | undefined;

    const initializeLayers = () => {
      layers = Array.from({ length: 6 }, (_, i) => ({
        points: Array.from({ length: numPoints }, (_, j) => ({
          x: (canvas.width / (numPoints - 1)) * j,
          y: 0,
          vy: 0,
        })),
        colorIndex: i,
        baseY: canvas.height * (0.3 + i * 0.15),
        amplitude: 80 + i * 30,
        frequency: 0.002 + i * 0.0003,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.0005 + i * 0.0002,
      }));
    };

    const updateLayers = () => {
      layers.forEach((layer, i) => {
        layer.points.forEach((point, j) => {
          point.x = (canvas.width / (numPoints - 1)) * j;
        });
        layer.baseY = canvas.height * (0.3 + i * 0.15);
      });
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      if (layers.length === 0) {
        initializeLayers();
      } else {
        updateLayers();
      }

      if (reducedMotion) drawFrame();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const drawFrame = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const colors = isDark ? darkColors : lightColors;

      layers.forEach((layer) => {
        if (!reducedMotion) layer.phase += layer.phaseSpeed;

        layer.points.forEach((point) => {
          const distToMouse = Math.sqrt(
            Math.pow(point.x - mouse.x, 2) +
              Math.pow(layer.baseY - mouse.y, 2),
          );

          const mouseInfluence = Math.max(0, 1 - distToMouse / 300);
          const mouseOffset = reducedMotion ? 0 : mouseInfluence * 20;

          const targetY =
            layer.baseY +
            Math.sin(point.x * layer.frequency + layer.phase) * layer.amplitude -
            mouseOffset;

          if (reducedMotion) {
            point.y = targetY;
            point.vy = 0;
          } else {
            point.vy += (targetY - point.y) * 0.02;
            point.vy *= 0.85;
            point.y += point.vy;
          }
        });

        ctx.beginPath();
        ctx.moveTo(layer.points[0].x, layer.points[0].y);

        for (let i = 0; i < layer.points.length - 1; i++) {
          const current = layer.points[i];
          const next = layer.points[i + 1];
          const midX = (current.x + next.x) / 2;
          const midY = (current.y + next.y) / 2;

          ctx.quadraticCurveTo(current.x, current.y, midX, midY);
        }

        const lastPoint = layer.points[layer.points.length - 1];
        ctx.lineTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, layer.baseY - 200, 0, canvas.height);
        gradient.addColorStop(0, colors[layer.colorIndex % colors.length]);
        gradient.addColorStop(
          1,
          colors[layer.colorIndex % colors.length].replace(/[\d.]+\)$/, "0)"),
        );

        ctx.fillStyle = gradient;
        ctx.fill();
      });
    };

    const animate = () => {
      drawFrame();
      animationId = requestAnimationFrame(animate);
    };

    const updateMotion = () => {
      if (animationId !== undefined) cancelAnimationFrame(animationId);
      reducedMotion = motionPreference.matches;
      window.removeEventListener("mousemove", handleMouseMove);
      if (reducedMotion) {
        drawFrame();
      } else {
        window.addEventListener("mousemove", handleMouseMove);
        animate();
      }
    };

    const observer = new MutationObserver(() => {
      const nextIsDark = document.documentElement.classList.contains("dark");
      if (nextIsDark === isDark) return;
      isDark = nextIsDark;
      if (reducedMotion) drawFrame();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    resizeCanvas();
    updateMotion();
    window.addEventListener("resize", resizeCanvas);
    motionPreference.addEventListener("change", updateMotion);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      motionPreference.removeEventListener("change", updateMotion);
      if (animationId !== undefined) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-50 mix-blend-normal blur-sm dark:blur-none"
    />
  );
}
