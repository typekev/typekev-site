import { Package2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { ArchivedSiteCard } from "./archive/ArchivedSiteCard";
import { archivedSitesData } from "./archive/archivedSitesData";
import { GitHubIcon } from "./icons/GitHubIcon";

export function Archive() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" size="sm" className="px-0 font-bold tracking-wide">
          Archive
        </Button>
      </DialogTrigger>
      <DialogContent className="gap-0 p-0 sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl">
        <DialogHeader className="px-4 pt-3">
          <DialogTitle className="text-lg font-bold">
            <Package2 className="mr-1.5 mb-0.5 inline-block" />
            Archive
          </DialogTitle>
        </DialogHeader>
        <nav className="flex-1 p-1 sm:p-4">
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
        <DialogDescription className="px-2 pb-4 text-center tracking-tight text-muted-foreground">
          The links above will take you to retired versions of this website, dating back to 2016.
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
