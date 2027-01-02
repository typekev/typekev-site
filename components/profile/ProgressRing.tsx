"use client";

import { useEffect, useRef } from "react";

const RING = {
  main: { size: 200, radius: 80, marker: 2.25, dot: 3.9 },
  mini: { size: 48, radius: 21, marker: 2.25, dot: 2.7 },
} as const;

interface ProgressRingProps {
  variant: keyof typeof RING;
  progress: number;
  notches: number[];
  isVisible: boolean;
}

const pointAt = (center: number, radius: number, progress: number) => {
  const angle = 2 * Math.PI * progress;
  return { x: center + radius * Math.sin(angle), y: center - radius * Math.cos(angle) };
};

export function ProgressRing({ variant, progress, notches, isVisible }: ProgressRingProps) {
  const { size, radius, marker, dot: dotSize } = RING[variant];
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const complete = progress >= 1;
  const strokeScale = variant === "mini" ? 0.68 : 1;
  const fillWidth = (complete ? 3 : 4.5) * strokeScale + (complete && variant === "mini" ? 0.5 : 0);
  const svgRef = useRef<SVGSVGElement>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!isVisible || !complete || !svg) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const angles = notches.map((notch) => 2 * Math.PI * notch);
    const speeds = notches.map((_, index) => 0.1 + index * 0.02);
    const sizes = notches.map(() => 1);
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let lastTime: number | undefined;

    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
    };
    const onPointerLeave = () => { pointer = null; };

    const animate = (time: number) => {
      const dt = lastTime === undefined ? 0 : Math.min(32, time - lastTime) / 1000;
      lastTime = time;
      const rect = svg.getBoundingClientRect();
      const scale = rect.width / size;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const hovering = pointer && Math.hypot(pointer.x - centerX, pointer.y - centerY) < rect.width * 0.36;
      const threshold = Math.max(28, radius * scale * 1.2);
      const response = 1 - Math.exp(-dt * 18);

      angles.forEach((angle, index) => {
        const dot = dotsRef.current[index];
        if (!dot) return;
        const x = center + radius * Math.sin(angle);
        const y = center - radius * Math.cos(angle);
        const distance = pointer
          ? Math.hypot(pointer.x - (rect.left + x * scale), pointer.y - (rect.top + y * scale))
          : Infinity;
        const proximity = Math.max(0, 1 - distance / threshold) ** 1.4;
        const baseSpeed = 0.1 + index * 0.02;
        const influence = Math.max(proximity, hovering ? 0.5 : 0);
        const targetSpeed = baseSpeed * (1 + 4 * influence);
        const targetSize = 1 + proximity;
        const speedResponse = 1 - Math.exp(-dt * (targetSpeed < speeds[index] ? 1 : 10));
        speeds[index] += (targetSpeed - speeds[index]) * speedResponse;
        const sizeResponse = targetSize < sizes[index] ? 1 - Math.exp(-dt * 3) : response;
        sizes[index] += (targetSize - sizes[index]) * sizeResponse;
        angles[index] += speeds[index] * dt;
        dot.setAttribute("cx", String(center + radius * Math.sin(angles[index])));
        dot.setAttribute("cy", String(center - radius * Math.cos(angles[index])));
        dot.setAttribute("r", String(dotSize * sizes[index]));
      });
      frame = requestAnimationFrame(animate);
    };

    const updateMotion = () => {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (motion.matches) {
        notches.forEach((notch, index) => {
          const dot = dotsRef.current[index];
          const point = pointAt(center, radius, notch);
          dot?.setAttribute("cx", String(point.x));
          dot?.setAttribute("cy", String(point.y));
          dot?.setAttribute("r", String(dotSize));
          sizes[index] = 1;
        });
      } else {
        frame = requestAnimationFrame(animate);
      }
    };

    if (variant === "main") {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }
    motion.addEventListener("change", updateMotion);
    updateMotion();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      motion.removeEventListener("change", updateMotion);
    };
  }, [isVisible, complete, notches, center, radius, size, dotSize, variant]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${size} ${size}`}
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="var(--foreground)"
        strokeWidth={variant === "mini" ? fillWidth : complete ? 2.5 : 4}
        strokeOpacity={variant === "main" ? 0.25 : 0.35}
      />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="var(--foreground)"
        strokeWidth={fillWidth}
        strokeOpacity={variant === "main" ? 0.92 : 1}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform={`rotate(-90 ${center} ${center})`}
      />
      {notches.map((notch, index) => {
        if (complete) {
          const orb = pointAt(center, radius, notch);
          return (
            <circle
              key={index}
              ref={(element) => { dotsRef.current[index] = element; }}
              cx={orb.x}
              cy={orb.y}
              r={dotSize}
              fill="var(--foreground)"
            />
          );
        }

        const markerLength = variant === "mini" ? fillWidth / 2 : marker;
        const inner = pointAt(center, radius - markerLength, notch);
        const outer = pointAt(center, radius + markerLength, notch);
        return (
          <line
            key={index}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke="var(--muted-foreground)"
            strokeWidth={variant === "main" ? 1.8 : 1.3}
          />
        );
      })}
    </svg>
  );
}
