"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";

import type { Note, Octave } from "@/lib/audio";
import {
  createAudioContext,
  getFreq,
  getMutedState,
  getServerMutedState,
  octaves,
  Oscillator,
  subscribeMutedState,
  validOscillators,
} from "@/lib/audio";
import { delay } from "@/lib/utils";

export type OscillatorContextType = Readonly<{
  playNote: (note: Note, octave?: Octave, fade?: number, type?: OscillatorType) => void;
  startNote: (note: Note) => void;
  stopNote: (note: Note) => void;
  playArpeggio: (notes: Note[], octave?: Octave, timeout?: number, fade?: number) => Promise<void>;
  nextOctave: () => void;
  nextOscillator: () => void;
  closePad: () => void;
  openPad: () => void;
  hasOpenedPad: boolean;
  oscillatorParam: OscillatorType | null;
  isMuted: boolean;
}>;

export const OscillatorContext = createContext<OscillatorContextType | null>(null);

const DEFAULT_OCTAVE: Octave = "o4" as const;
type ActiveFreq = Readonly<{ oscillator: OscillatorNode; gain: GainNode }>;

export function OscillatorProvider({ children }: React.PropsWithChildren) {
  const router = useRouter();
  const audioRef = useRef<AudioContext | null>(null);
  const activeFreqsRef = useRef<Map<number, ActiveFreq>>(new Map());
  const oscillatorPreviewRef = useRef(0);
  const [currentOctave, setCurrentOctave] = useState<Octave>(DEFAULT_OCTAVE);
  const [oscillatorParam, setOscillatorParam] = useState<OscillatorType | null>(null);
  const [lastOscillator, setLastOscillator] = useState<OscillatorType | null>(null);
  const isMuted = useSyncExternalStore(subscribeMutedState, getMutedState, getServerMutedState);

  useEffect(() => {
    audioRef.current = createAudioContext();

    return () => {
      audioRef.current?.close();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") oscillatorPreviewRef.current += 1;
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const startNote = useCallback(
    (note: Note) => {
      if (audioRef.current && !isMuted) {
        const freq = getFreq(note, currentOctave);

        if (!activeFreqsRef.current.has(freq)) {
          const nodes = Oscillator.start(audioRef.current, freq);
          activeFreqsRef.current.set(freq, nodes);
        }
      }
    },
    [currentOctave, isMuted]
  );

  const stopNote = useCallback(
    (note: Note) => {
      if (audioRef.current) {
        const freq = getFreq(note, currentOctave);
        const activeFreq = activeFreqsRef.current.get(freq);

        if (activeFreq) {
          Oscillator.stop(audioRef.current, activeFreq.oscillator, activeFreq.gain);
          activeFreqsRef.current.delete(freq);
        }
      }
    },
    [currentOctave]
  );

  const playNote = useCallback(
    (note: Note, octave = currentOctave, fade = 0.75, type?: OscillatorType) => {
      if (audioRef.current && !isMuted) {
        const freq = getFreq(note, octave);
        const { oscillator, gain } = Oscillator.start(audioRef.current, freq, type);
        Oscillator.stop(audioRef.current, oscillator, gain, fade);
      }
    },
    [currentOctave, isMuted]
  );

  const stopAllNotes = useCallback(() => {
    oscillatorPreviewRef.current += 1;

    if (audioRef.current) {
      for (const [, activeFreq] of activeFreqsRef.current) {
        Oscillator.stop(audioRef.current, activeFreq.oscillator, activeFreq.gain, 0.2);
      }

      activeFreqsRef.current.clear();
    }
  }, []);

  const playArpeggio = useCallback(
    async (notes: Note[], octave = currentOctave, timeout = 75, fade = 0.75) => {
      for (const note of notes) {
        playNote(note, octave, fade);
        await delay(timeout);
      }
    },
    [playNote, currentOctave]
  );

  const nextOctave = useCallback(() => {
    stopAllNotes();

    const octaveKeys = Object.keys(octaves) as Octave[];
    setCurrentOctave((prevOctave) => {
      const currentIndex = octaveKeys.indexOf(prevOctave);
      const nextOctave = octaveKeys[(currentIndex + 1) % octaveKeys.length];
      playArpeggio(["C", "G"], nextOctave);
      return nextOctave;
    });
  }, [stopAllNotes, playArpeggio]);

  const nextOscillator = useCallback(() => {
    stopAllNotes();

    const generation = oscillatorPreviewRef.current;
    const oldType = oscillatorParam ?? "square";
    const currentIndex = validOscillators.indexOf(oldType);
    const nextType = validOscillators[(currentIndex + 1) % validOscillators.length];

    const url = new URL(window.location.href);
    url.searchParams.set("oscillator", nextType);
    router.replace(url.toString(), { scroll: false });

    if (audioRef.current && !isMuted) {
      playNote("C", currentOctave, 0.75, oldType);

      delay(150).then(() => {
        if (oscillatorPreviewRef.current === generation) {
          playNote("E", currentOctave, 1.25, nextType);
          playNote("G", currentOctave, 1.25, nextType);
        }
      });
    }
  }, [currentOctave, isMuted, oscillatorParam, playNote, router, stopAllNotes]);

  const updateOscillator = useCallback((type: OscillatorType | null) => {
    setOscillatorParam(type);
    if (type) setLastOscillator(type);
  }, []);

  const openPad = useCallback(() => {
    const url = new URL(window.location.href);
    if (url.pathname !== "/") {
      url.pathname = "/";
      url.search = "";
      url.hash = "";
    }
    url.searchParams.set("oscillator", lastOscillator ?? "square");
    router.replace(url.toString(), { scroll: false });
  }, [lastOscillator, router]);

  const closePad = useCallback(() => {
    stopAllNotes();
    setOscillatorParam(null);

    const url = new URL(window.location.href);
    url.searchParams.delete("oscillator");
    router.replace(url.toString(), { scroll: false });
  }, [router, stopAllNotes]);

  const value: OscillatorContextType = {
    playNote,
    startNote,
    stopNote,
    playArpeggio,
    nextOctave,
    nextOscillator,
    closePad,
    openPad,
    hasOpenedPad: lastOscillator !== null,
    oscillatorParam,
    isMuted,
  };

  return (
    <OscillatorContext.Provider value={value}>
      <Suspense>
        <OscillatorWatcher setOscillatorParam={updateOscillator} />
      </Suspense>
      {children}
    </OscillatorContext.Provider>
  );
}

interface OscillatorWatcherProps {
  setOscillatorParam: (param: OscillatorType | null) => void;
}

function OscillatorWatcher({ setOscillatorParam }: OscillatorWatcherProps) {
  const searchParams = useSearchParams();
  const oscillatorParam = searchParams.get("oscillator");

  useEffect(() => {
    setOscillatorParam(
      validOscillators.includes(oscillatorParam as OscillatorType)
        ? (oscillatorParam as OscillatorType)
        : null
    );
  }, [oscillatorParam, setOscillatorParam]);

  return null;
}
