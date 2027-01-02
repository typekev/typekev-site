"use client";

import { Archive as ArchiveIcon } from "lucide-react";

import { ArchivedSiteCard } from "./archive/ArchivedSiteCard";
import { archivedSitesData } from "./archive/archivedSitesData";
import { GitHubIcon } from "./icons/GitHubIcon";
import { ReferencePopover } from "./profile/ReferencePopover";

export function Archive() {
  return (
      <ReferencePopover
        id="archive"
        mark={
          <ArchiveIcon
            strokeWidth={2.25}
            className="inline-block size-2.5 transition-all group-hover:[stroke-width:2.75]"
          />
        }
        title="Archive"
        className="max-h-[min(80dvh,calc(100vh-1rem))] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto [&>*]:px-0"
      >
        <nav className="flex-1 px-1 pb-1">
          <ol className="grid max-h-[calc(100vh-9.5rem)] grid-cols-2 gap-1 overflow-x-hidden overflow-y-auto pb-1 sm:gap-1.5 lg:grid-cols-3">
            {archivedSitesData.map((website) => (
              <li key={website.version}>
                <a href={website.url} target="_blank" rel="noopener noreferrer">
                  <ArchivedSiteCard website={website} />
                </a>
              </li>
            ))}
            <li className="aspect-16/11 overflow-hidden rounded-md border border-foreground/10 duration-300 hover:border-foreground/50 sm:border-2">
              <a
                href="https://github.com/typekev/typekev-site"
                target="_blank"
                rel="noopener noreferrer"
              >
                <figure className="group flex aspect-16/11 flex-col items-center justify-center gap-2 bg-black/90 text-white duration-300 hover:bg-black">
                  <GitHubIcon className="h-[55%] w-auto shrink-0 scale-90 duration-300 group-hover:scale-100" />
                  <figcaption className="-mt-1 max-w-full text-center text-sm font-semibold whitespace-pre sm:text-sm md:text-base">
                    Open GitHub Repo<span className="hidden sm:inline">sitory</span>
                  </figcaption>
                </figure>
              </a>
            </li>
          </ol>
        </nav>
        <p className="px-2 text-center tracking-tight text-muted-foreground">
          The links above will take you to retired versions of this website, dating back to 2016.
        </p>
      </ReferencePopover>
  );
}
