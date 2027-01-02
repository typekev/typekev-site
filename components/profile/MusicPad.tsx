"use client";

import { startTransition, useEffect, useEffectEvent, useState } from "react";

import { useOscillator } from "@/hooks/useOscillator";
import type { Note } from "@/lib/audio";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";

export type Key = "Q" | "W" | "E" | "R" | "T" | "Y" | "U" | "I" | "O" | "P";
export const keys: Partial<Record<Key, Note>> = {
  Q: "C",
  W: "D",
  E: "E",
  R: "F",
  T: "G",
  Y: "A",
};

const hiddenKeys: Partial<Record<Key, Note>> = {
  U: "B",
  I: "NextC",
};

const keyOrder: Key[] = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const ENTER_STEP = 200;

export function MusicPad() {
  const { startNote, stopNote, nextOctave, nextOscillator, closePad, oscillatorParam, isMuted } = useOscillator();
  const [pressedKeys, setPressedKeys] = useState<Set<Key>>(new Set());
  const [revealedKeys, setRevealedKeys] = useState<Set<Key>>(new Set());
  const isOpen = Boolean(oscillatorParam);
  if (!isOpen && pressedKeys.size) setPressedKeys(new Set());
  const close = () => startTransition(closePad);
  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape") return close();
    if (event.repeat) return;
    const key = event.key.toUpperCase() as Key;
    const note = keys[key] ?? hiddenKeys[key];
    if (!note && key !== "O" && key !== "P") return;

    setPressedKeys((prev) => new Set(prev).add(key));
    if (!keys[key]) setRevealedKeys((prev) => new Set(prev).add(key));
    if (note) startNote(note);
    else if (key === "O") nextOctave();
    else nextOscillator();
  });

  const handleKeyUp = useEffectEvent((event: KeyboardEvent) => {
    const key = event.key.toUpperCase() as Key;
    if (!keyOrder.includes(key)) return;
    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    const note = keys[key] ?? hiddenKeys[key];
    if (note) stopNote(note);
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => handleKeyDown(event);
    const onKeyUp = (event: KeyboardEvent) => handleKeyUp(event);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [isOpen]);

  if (!oscillatorParam) return null;

  return (
    <fieldset className="mx-auto grid w-full max-w-54 min-w-0 grid-cols-4 gap-2 sm:mx-0 sm:w-54 sm:flex-none">
      <legend className="sr-only">Music Pad controlled by QWERTYUIOP keys; Esc closes the pad</legend>
      <Button
        aria-label="Close music pad"
        onClick={close}
        variant="glass"
        size="lg-icon"
        className="h-7 w-full min-w-0 self-start animate-in rounded-lg pb-0.5 text-base leading-none font-semibold normal-case fade-in slide-in-from-bottom-2"
        style={{ animationDuration: `${ENTER_STEP}ms` }}
      >
        esc
      </Button>
      {keyOrder.map((key, index) => {
        const note = keys[key] ?? hiddenKeys[key];
        const hidden = !keys[key];
        const revealed = revealedKeys.has(key);
        const button = (
          <Button
            key={key}
            onMouseDown={note ? () => startNote(note) : undefined}
            onMouseUp={note ? () => stopNote(note) : undefined}
            onMouseLeave={note ? () => stopNote(note) : undefined}
            onClick={key === "O" ? nextOctave : key === "P" ? nextOscillator : undefined}
            variant="glass"
            size="lg-icon"
            className={cn(
              "aspect-square h-auto w-full min-w-0 animate-in font-black uppercase fade-in slide-in-from-bottom-2",
              key === "Q" && "col-start-1",
              hidden && (note
                ? "border-secondary text-secondary shadow-secondary/25 active:bg-secondary/20 dark:border-secondary dark:active:bg-secondary/50"
                : "border-accent text-accent shadow-accent/25 active:bg-accent/20 dark:border-accent dark:active:bg-accent/50"),
              pressedKeys.has(key) && !isMuted && "active"
            )}
            style={{ animationDuration: `${(index + 2) * ENTER_STEP}ms` }}
            tabIndex={hidden && !revealed ? -1 : undefined}
            disabled={isMuted}
          >
            {key}
          </Button>
        );

        if (!hidden) return button;

        return (
          <label
            key={key}
            className={revealed ? "w-full self-start" : "opacity-0"}
            onClick={() => setRevealedKeys((prev) => new Set(prev).add(key))}
            onMouseDown={() => setRevealedKeys((prev) => new Set(prev).add(key))}
          >
            {button}
          </label>
        );
      })}
    </fieldset>
  );
}
