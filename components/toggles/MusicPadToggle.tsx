"use client";

import { startTransition } from "react";

import { Music, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useOscillator } from "@/hooks/useOscillator";

export function MusicPadToggle() {
  const { hasOpenedPad, oscillatorParam, openPad, closePad } = useOscillator();

  if (!hasOpenedPad) return null;

  return (
    <Button
      variant="glass"
      size="lg-icon"
      aria-label={oscillatorParam ? "Close Music Pad" : "Open Music Pad"}
      className={oscillatorParam ? "group opacity-50 hover:opacity-100 focus-visible:opacity-100" : undefined}
      onClick={() => oscillatorParam ? startTransition(closePad) : openPad()}
    >
      <Music className={oscillatorParam ? "size-5 group-hover:hidden group-focus-visible:hidden" : "size-5"} aria-hidden="true" />
      {oscillatorParam && <X className="hidden size-5 group-hover:block group-focus-visible:block" aria-hidden="true" />}
    </Button>
  );
}
