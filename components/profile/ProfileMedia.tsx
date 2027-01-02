"use client";

import { Activity, useState, useSyncExternalStore, ViewTransition } from "react";
import { createPortal } from "react-dom";

import { useOscillator } from "@/hooks/useOscillator";

import { keys, MusicPad } from "./MusicPad";
import { FloatingProfileBadge, ProfileBadge } from "./ProfileBadge";
import { ProfileBadgeSkeleton } from "./ProfileBadgeSkeleton";
import { profileImagesData as images } from "./profileImagesData";
import { useScrollProgress } from "./useScrollProgress";

const getProfileImageIndex = () => {
  if (typeof window === "undefined") return 0;
  const index = Number(localStorage.getItem("profileImageIndex"));
  return Number.isInteger(index) && index >= 0 && index < images.length ? index : 0;
};

const subscribeProfileImage = (onChange: () => void) => {
  window.addEventListener("profileimagechange", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("profileimagechange", onChange);
    window.removeEventListener("storage", onChange);
  };
};

const getServerProfileImageIndex = () => undefined;

export function ProfileMedia() {
  const { playNote, playArpeggio, oscillatorParam, isMuted, openPad, hasOpenedPad } = useOscillator();
  const imageIndex = useSyncExternalStore(
    subscribeProfileImage,
    getProfileImageIndex,
    getServerProfileImageIndex
  );
  const [secretStarted, setSecretStarted] = useState(false);
  const isPadVisible = Boolean(oscillatorParam) && !isMuted;
  const { badgeRef, progress, notches, isFloatingBadgeVisible, isMainBadgeVisible } = useScrollProgress(
    () => {
      if (oscillatorParam || hasOpenedPad) return;
      if (!isMuted) playArpeggio(["C", "E", "G", "B"], undefined, 125, 2);
      openPad();
    },
    isPadVisible
  );

  const handlePortraitClick = () => {
    if (imageIndex === undefined) return;

    if (!secretStarted && !hasOpenedPad && imageIndex === images.length - 1) setSecretStarted(true);
    if (secretStarted || hasOpenedPad) {
      const notes = Object.values(keys);
      const note = notes[imageIndex % notes.length];
      if (note) playNote(note, undefined, 1);
    }
    if (secretStarted && !hasOpenedPad && imageIndex === images.length - 1) {
      playArpeggio(["C", "E", "G", "B"], undefined, 125, 2);
      openPad();
    }

    localStorage.setItem("profileImageIndex", ((imageIndex + 1) % images.length).toString());
    window.dispatchEvent(new Event("profileimagechange"));
  };

  return (
    <section
      aria-label="About Kevin"
      data-show-pad={isPadVisible}
      className="profile-media relative grid w-full min-w-0 shrink-0 place-items-center sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-6 lg:justify-start"
    >
      {imageIndex === undefined ? (
        <ProfileBadgeSkeleton />
      ) : (
        <ProfileBadge
          imageIndex={imageIndex}
          progress={progress}
          notches={notches}
          inert={isFloatingBadgeVisible}
          isRingVisible={isMainBadgeVisible}
          onClick={handlePortraitClick}
          badgeRef={badgeRef}
        />
      )}
      <Activity mode={oscillatorParam ? "visible" : "hidden"}>
        <ViewTransition default="none" exit="music-pad-exit">
          <MusicPad />
        </ViewTransition>
      </Activity>
      {imageIndex !== undefined &&
        typeof document !== "undefined" &&
        createPortal(
          <FloatingProfileBadge
            imageIndex={imageIndex}
            progress={progress}
            notches={notches}
            isVisible={isFloatingBadgeVisible}
            isRingVisible={isFloatingBadgeVisible}
            onClick={() => window.scrollTo({ top: 0 })}
          />,
          document.body
        )}
    </section>
  );
}
