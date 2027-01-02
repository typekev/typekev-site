"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { XIcon } from "lucide-react";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface ReferencePopoverProps {
  id: string;
  mark: ReactNode;
  title: string;
  className?: string;
  children: ReactNode;
}

export function ReferencePopover({ id, mark, title, className, children }: ReferencePopoverProps) {
  const [open, setOpen] = useState(false);
  const supRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const interactedOutsideRef = useRef(false);
  const accessibleLabel = id.startsWith("reference-") ? `Reference ${id.slice(10)}: ${title}` : title;

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === `#${id}`) {
        triggerRef.current?.focus();
        setOpen(true);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [id]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      interactedOutsideRef.current = false;
    } else if (window.location.hash === `#${id}`) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
    setOpen(nextOpen);
  };

  const handleCloseAutoFocus = (event: Event) => {
    event.preventDefault();
    if (!interactedOutsideRef.current) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    event.currentTarget.click();
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverAnchor virtualRef={supRef} />
      <PopoverTrigger asChild>
        <a
          ref={triggerRef}
          role="button"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-describedby={id}
          className="group cursor-pointer no-underline underline-offset-4 transition-colors box-decoration-clone hover:text-foreground hover:decoration-foreground hover:[&_sup]:font-bold focus:outline-none focus-visible:rounded-[0.375rem] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground data-[state=open]:text-foreground data-[state=open]:decoration-foreground motion-reduce:transition-none [&_sup]:ms-[0.08em] [&_sup]:text-[0.62em] [&_sup]:leading-0 [&_sup]:font-semibold [&_sup]:break-inside-avoid"
        >
          <dfn className="not-italic no-underline group-hover:underline group-data-[state=open]:underline">
            {title}
          </dfn>
          <sup ref={supRef} aria-hidden="true">
            {mark}
          </sup>
        </a>
      </PopoverTrigger>
      <PopoverContent
        ref={popupRef}
        id={id}
        aria-label={accessibleLabel}
        side="top"
        align="center"
        sideOffset={8}
        collisionPadding={8}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          popupRef.current?.focus({ preventScroll: true });
        }}
        onCloseAutoFocus={handleCloseAutoFocus}
        onInteractOutside={() => {
          interactedOutsideRef.current = true;
        }}
        className={cn(
          "w-72 gap-0 rounded-lg border bg-popover p-4 text-sm leading-relaxed text-popover-foreground shadow-lg ring-0",
          className,
        )}
      >
        <header className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex min-w-0 items-center gap-2 font-sans text-base leading-none font-bold">
            <data
              value={typeof mark === "string" || typeof mark === "number" ? String(mark) : id}
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border-2 border-current font-sans text-base leading-none font-bold not-italic [&_svg]:size-4"
              aria-hidden="true"
            >
              {mark}
            </data>
            <dfn className="min-w-0 truncate not-italic">{title}</dfn>
          </h2>
          <button
            type="button"
            aria-label={`Close ${accessibleLabel}`}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            onClick={() => handleOpenChange(false)}
          >
            <XIcon />
          </button>
        </header>
        {children}
      </PopoverContent>
    </Popover>
  );
}
