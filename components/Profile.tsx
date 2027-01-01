"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { OscillatorProvider } from "@/contexts/OscillatorContext";

import { ProfileMedia } from "./profile/ProfileMedia";
import { ReferencePopover } from "./profile/ReferencePopover";
import { Button } from "./ui/button";

export function Profile() {
  return (
    <>
      <OscillatorProvider>
        <ProfileMedia />
      </OscillatorProvider>
      <h1 className="profile-intro leading-[1.1] md:leading-[3.25rem] lg:leading-[1.07]">
        Hi, I’m Kevin Gonzalez. I&nbsp;build software and bring ideas to life.
      </h1>
      <section className="grid justify-items-center gap-5 lg:gap-3 xl:gap-5 lg:justify-items-start">
        <blockquote className="glass-box rounded-s-none rounded-e-2xl border-s-4 py-4 pe-4 ps-5 sm:pe-6 sm:ps-8 lg:py-2 lg:pe-4 lg:ps-6 lg:max-w-none">
          <p className="text-pretty text-xl font-medium text-foreground md:text-xl/[1.45] lg:text-lg/[1.45] xl:text-xl/[1.5]">
            I’ve been making things on computers since the 2000s, for both{" "}
            <ReferencePopover id="reference-1" mark={1} title="work">
              <p>
                <>
                  I started in IT networks in New York, moved into agency software, and eventually
                  landed in Luxembourg working on enterprise systems and AI. You can check out my{" "}
                  <a href="#career-heading" className="text-link">
                    career timeline
                  </a>{" "}
                  below or find me on{" "}
                  <a
                    href="https://www.linkedin.com/in/kevingme"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  .
                </>
              </p>
            </ReferencePopover>{" "}
            and{" "}
            <ReferencePopover id="reference-2" mark={2} title="fun">
              <p>
                <>
                  Things like{" "}
                  <a
                    href="https://blob-game.vercel.app/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Blob Game
                  </a>
                  , the{" "}
                  <Link href="/?oscillator=square" className="text-link">
                    Music Pad
                  </Link>{" "}
                  on this page, older versions of this site in my{" "}
                  <a href="#archive" className="text-link">
                    Archive
                  </a>
                  , and other projects on{" "}
                  <a
                    href="https://github.com/typekev"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  .
                </>
              </p>
            </ReferencePopover>
            . Along the way, I’ve worked as an{" "}
            <ReferencePopover id="reference-3" mark={3} title="AI & Technical Lead">
              <p>
                <>
                  Since 2018 I’ve been leading AI and software engineering teams and teaching
                  engineers. I also{" "}
                  <a
                    href="https://www.wort.lu/wirtschaft/kuenstliche-intelligenz-lernen-und-entmystifizieren/1078884.html"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    cofounded an AI Academy
                  </a>{" "}
                  in Luxembourg that was named the country’s{" "}
                  <a
                    href="https://www.devoteam.com/lu/news-and-pr/lai-academy-de-devoteam-luxembourg-recompensee-lors-des-ict-luxembourg-awards/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    most innovative ICT training program in 2019
                  </a>
                  .
                </>
              </p>
            </ReferencePopover>
            , a{" "}
            <ReferencePopover id="reference-4" mark={4} title="Solutions Architect">
              <p>
                <>
                  I’ve spent years translating business and compliance needs into working software
                  systems. Most of that has been in{" "}
                  <a
                    href="https://www.linkedin.com/in/kevingme/details/experience"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI, space tech, and FinTech
                  </a>
                  .
                </>
              </p>
            </ReferencePopover>
            , a{" "}
            <ReferencePopover id="reference-5" mark={5} title="Technical Program Manager">
              <p>
                <>
                  I’ve performed TPM roles where I write code 90% of the time and ones where I
                  don’t touch it at all. In full-time TPM roles, my focus is aligning engineering
                  departments to business objectives and managing the big picture.
                </>
              </p>
            </ReferencePopover>
            , and a{" "}
            <ReferencePopover id="reference-6" mark={6} title="Principal Software Engineer">
              <p>
                <>
                  Since 2021 I’ve owned the engineering side of larger AI platforms and SaaS
                  products. One of my projects won the{" "}
                  <a
                    href="https://www.siliconluxembourg.lu/emailtree-awarded-third-place-at-wolves-summit/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Wolves Summit 2021
                  </a>{" "}
                  pitch contest.
                </>
              </p>
            </ReferencePopover>
            . Today, I drive{" "}
            <ReferencePopover id="reference-7" mark={7} title="AI software at SES">
              <p>
                <>
                  I joined SES in innovation before moving into asset and systems optimization in
                  2023. Between then and now, I’ve helped bring{" "}
                  <a
                    href="https://capacityglobal.com/news/ses-edgeai-connect-transforming-connectivity-with-multi-orbit-ai-integration/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SES EdgeAI Connect
                  </a>{" "}
                  to market and overseen other major software and AI programs across the business.
                </>
              </p>
            </ReferencePopover>
            , and I’m the founder of{" "}
            <ReferencePopover id="reference-8" mark={8} title="Symphonee AI">
              <p>
                <>
                  Since 2025 I’ve been running{" "}
                  <a
                    href="https://symphonee.ai/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Symphonee AI
                  </a>
                  , a recruiting workspace that uses browser and meeting context to automate
                  outreach, record updates, and follow-ups while leaving final decisions to people.{" "}
                  <a
                    href="https://apply.symphonee.ai/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Symphonee Apply
                  </a>{" "}
                  handles tailored applications for candidates.
                </>
              </p>
            </ReferencePopover>{" "}
            and{" "}
            <ReferencePopover id="reference-9" mark={9} title="Scale Tiny">
              <p>
                <>
                  Also since 2025,{" "}
                  <a
                    href="https://scaletiny.com/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Scale Tiny
                  </a>{" "}
                  has been my independent studio for shipping small, focused software based on user
                  feedback, like{" "}
                  <a
                    href="https://chromewebstore.google.com/detail/workspace-for-whatsapp-we/bknjklochdmhbmmkfllgmodkndnkfanm"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Workspace
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://chromewebstore.google.com/detail/plhhcimiiomhjmdamdodhihhglifdpem"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Polls Exporter
                  </a>{" "}
                  (2,000+ Chrome Web Store users).
                </>
              </p>
            </ReferencePopover>
            .
          </p>
        </blockquote>
        <menu className="flex flex-wrap items-center gap-3 justify-self-start">
          <Button
            variant="glass"
            size="lg"
            className="h-11 gap-1.5 text-base font-semibold tracking-wide"
            asChild
          >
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
