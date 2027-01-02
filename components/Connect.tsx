import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";

import { GitHubIcon } from "./icons/GitHubIcon";
import { LinkedInIcon } from "./icons/LinkedInIcon";

export function Connect() {
  return (
    <section aria-labelledby="connect-heading">
      <h2 id="connect-heading" className="section-heading mb-4">
        Connect
      </h2>
      <address className="grid space-y-1 not-italic">
        <Button asChild variant="link" className="h-10 w-fit gap-2.5 px-0! text-base">
          <a href="mailto:hi@keving.me" aria-label="Send email to Kevin Gonzalez">
            <Send className="size-5" />
            hi@keving.me
          </a>
        </Button>
        <Button asChild variant="link" className="h-10 w-fit gap-2.5 px-0! text-base">
          <a
            href="https://linkedin.com/in/kevingme"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Kevin's LinkedIn profile (opens in new tab)"
          >
            <LinkedInIcon className="size-5" />
            LinkedIn
          </a>
        </Button>
        <Button asChild variant="link" className="h-10 w-fit gap-2.5 px-0! text-base">
          <a
            href="https://github.com/typekev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Kevin's GitHub profile (opens in new tab)"
          >
            <GitHubIcon className="size-5" />
            GitHub
          </a>
        </Button>
      </address>
    </section>
  );
}
