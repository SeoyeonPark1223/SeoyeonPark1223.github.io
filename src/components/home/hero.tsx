import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div className="container-page relative pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Link
          href={profile.current.href}
          className="group inline-flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-2.5 text-xs font-medium text-muted-foreground shadow-xs transition-colors hover:border-border-strong hover:text-foreground"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          {profile.current.label}
          <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1 className="mt-7 text-[2.5rem] leading-[1.05] font-semibold tracking-tighter text-balance sm:text-6xl">
          {profile.name}
          <span className="block text-subtle-foreground">{profile.role}</span>
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {profile.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Button asChild size="lg">
            <a href={`mailto:${profile.email}`}>
              <Mail />
              Get in touch
            </a>
          </Button>
          <div className="ml-1 flex items-center">
            <Button asChild size="icon" variant="ghost">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon className="size-[18px]" />
              </a>
            </Button>
            <Button asChild size="icon" variant="ghost">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon className="size-[18px]" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
