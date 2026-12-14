"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { DropdownMenu } from "radix-ui";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const itemClass =
  "flex cursor-default items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm outline-none select-none data-[highlighted]:bg-accent";

/** Section menu for screens narrower than `md`, where the inline nav is hidden. */
export function MobileNav() {
  return (
    // Non-modal so the page isn't scroll-locked while a section link navigates.
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Open menu" className="md:hidden">
          <Menu />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          // Returning focus to the trigger cancels the scroll to the chosen section.
          onCloseAutoFocus={(event) => event.preventDefault()}
          className="z-50 min-w-48 rounded-lg border bg-background p-1 shadow-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          {siteConfig.nav.map((item) => (
            <DropdownMenu.Item key={item.href} asChild className={itemClass}>
              <Link href={item.href}>{item.label}</Link>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
