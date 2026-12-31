import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { OscillatorProvider } from "@/contexts/OscillatorContext";

import { ProfileMedia } from "./profile/ProfileMedia";
import { Button } from "./ui/button";

export function Profile() {
  return (
    <>
      <OscillatorProvider>
        <ProfileMedia />
      </OscillatorProvider>
      <h1 className="profile-intro">
        Hi, I’m Kevin Gonzalez. I build software and bring ideas to life.
      </h1>
      <section className="container grid justify-items-center gap-5 lg:justify-items-end">
        <section
          aria-label="Career coaching"
          className="rounded-r-2xl border-l-4 border-foreground/30 bg-muted/40 px-6 py-4 backdrop-blur-xl"
        >
          <p className="text-xl font-medium text-foreground md:text-2xl">
            <em className="font-semibold not-italic">Let’s take your career further together.</em>{" "}
            I&nbsp;coach&nbsp;software engineers who want to work inter&shy;nationally, grow into
            leadership, or build something of their own.
          </p>
        </section>
        <menu className="flex flex-wrap items-center gap-3 justify-self-start">
          <Button variant="glass" size="lg" className="h-11 gap-1.5 text-base font-semibold tracking-wide" asChild>
            <a href="#connect-heading">Connect</a>
          </Button>
          <Button variant="link" size="lg" className="h-11 gap-1.5 px-0 text-base font-semibold tracking-wide" asChild>
            <Link href="/coaching">
              Career coaching
              <ArrowRight className="size-4.5 stroke-[2.5] rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </Button>
        </menu>
      </section>
    </>
  );
}
