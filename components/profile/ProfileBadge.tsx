"use client";

import type { Ref } from "react";
import Image from "next/image";

import { Button } from "../ui/button";
import { ProgressRing } from "./ProgressRing";
import { profileImagesData as images } from "./profileImagesData";

interface BadgeProps {
  imageIndex: number;
  progress: number;
  notches: number[];
  isRingVisible: boolean;
  inert?: boolean;
  onClick: () => void;
}

const portraitButtonClass =
  "absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-full p-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)] focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none dark:shadow-[0_8px_24px_rgba(255,255,255,0.08)]";

function PortraitButton({ imageIndex, inert, onClick, mini = false }: Pick<BadgeProps, "imageIndex" | "inert" | "onClick"> & { mini?: boolean }) {
  const visibleImages = mini ? [images[imageIndex]] : images;
  return (
    <Button
      aria-label={mini ? "Back to top" : "Show next profile picture"}
      onClick={onClick}
      inert={inert}
      className={`${portraitButtonClass} ${mini ? "size-[30px] border-2 border-foreground/20" : "size-40 border-4 border-foreground/20 transition-all duration-300 hover:scale-103 hover:border-foreground/40"}`}
    >
      {visibleImages.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          className={mini || index === imageIndex ? "size-full object-contain" : "hidden"}
          alt="Kevin Gonzalez"
          width={mini ? 30 : 152}
          height={mini ? 30 : 152}
          loading={mini || index === imageIndex || index === (imageIndex + 1) % images.length ? "eager" : "lazy"}
        />
      ))}
    </Button>
  );
}

export function ProfileBadge(props: BadgeProps & {
  badgeRef?: Ref<HTMLElement>;
}) {
  const { badgeRef, progress, notches } = props;
  return (
    <figure ref={badgeRef} className="relative size-56">
      <ProgressRing variant="main" progress={progress} notches={notches} isVisible={props.isRingVisible} />
      <PortraitButton {...props} />
    </figure>
  );
}

export function FloatingProfileBadge(props: BadgeProps & { isVisible: boolean }) {
  const { progress, notches, isVisible } = props;
  return (
    <figure
      inert={!isVisible}
      className={`fixed top-6 left-6 z-40 size-11 overflow-visible transition-[translate,opacity,visibility] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        isVisible ? "translate-y-0 opacity-100" : "invisible -translate-y-15 pointer-events-none opacity-0"
      }`}
    >
      <ProgressRing variant="mini" progress={progress} notches={notches} isVisible={props.isRingVisible} />
      <PortraitButton {...props} mini />
    </figure>
  );
}
