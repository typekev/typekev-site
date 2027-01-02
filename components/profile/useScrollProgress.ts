"use client";

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";

const SECTION_HEADINGS = ["ventures-heading", "career-heading", "connect-heading"];

const getCompact = () => window.matchMedia("(width < 40rem)").matches;
const getServerCompact = () => false;
const subscribeCompact = (onChange: () => void) => {
  const media = window.matchMedia("(width < 40rem)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

export function useScrollProgress(onComplete: () => void, isPadVisible: boolean) {
  const isCompact = useSyncExternalStore(subscribeCompact, getCompact, getServerCompact);
  const [progress, setProgress] = useState(0);
  const [notches, setNotches] = useState<number[]>([0]);
  const [isFloatingBadgeVisible, setIsFloatingBadgeVisible] = useState(false);
  const [isMainBadgeInView, setIsMainBadgeInView] = useState(false);
  const badgeRef = useRef<HTMLElement>(null);
  const handleComplete = useEffectEvent(onComplete);

  useEffect(() => {
    let frame = 0;
    let scrollRange = 0;
    let completed = false;

    const update = () => {
      frame = 0;
      const value = scrollRange ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
      if (value >= 1 && !completed) {
        completed = true;
        handleComplete();
      }
      setProgress(completed ? 1 : value);

      const rect = badgeRef.current?.getBoundingClientRect();
      if (rect) {
        const { top, bottom } = rect;
        setIsMainBadgeInView(bottom > 0 && top < window.innerHeight);
        const mobile = window.matchMedia("(width < 64rem)").matches;
        setIsFloatingBadgeVisible((shown) => mobile && (bottom <= -24 || (bottom < -8 && shown)));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      const documentHeight = Math.max(1, document.documentElement.scrollHeight);
      const maxScroll = Math.max(0, documentHeight - window.innerHeight);
      scrollRange = Math.max(0, maxScroll - Math.min(48, maxScroll * 0.05));
      const tops = SECTION_HEADINGS.flatMap((id) => {
        const heading = document.getElementById(id);
        return heading ? [heading.getBoundingClientRect().top + window.scrollY] : [];
      });
      const positions = [0, ...tops.map((top) => top / (scrollRange || 1)).filter((p) => p > 0 && p < 1)];
      setNotches((current) =>
        current.length === positions.length && current.every((value, i) => value === positions[i])
          ? current
          : positions
      );
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  return {
    badgeRef,
    progress,
    notches,
    isFloatingBadgeVisible,
    isMainBadgeVisible: isMainBadgeInView && !isFloatingBadgeVisible && !(isCompact && isPadVisible),
  };
}
