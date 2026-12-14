import Image from "next/image";
import Link from "next/link";

import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { profile } from "@/content";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <Image
            src={profile.avatar.src}
            alt=""
            width={28}
            height={28}
            loading="eager"
            className="size-7 rounded-full border object-cover"
          />
          {profile.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="mr-1 hidden items-center gap-1 md:flex">
            {siteConfig.nav.map((item) => (
              <Button key={item.href} asChild variant="ghost" size="sm" className="px-2.5">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
