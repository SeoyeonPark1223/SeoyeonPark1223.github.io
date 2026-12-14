import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-start py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page doesn’t exist.</h1>
      <p className="mt-3 text-muted-foreground">The link may be outdated, or the page has moved.</p>
      <Button asChild variant="secondary" className="mt-8">
        <Link href="/">
          <ArrowLeft />
          Back home
        </Link>
      </Button>
    </div>
  );
}
