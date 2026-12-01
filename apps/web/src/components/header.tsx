"use client";
import { cn } from "@cse416-project-jmac/ui/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { authClient } from "@/lib/auth-client";

import { BrandLogo } from "./brand-logo";
import { ModeToggle } from "./mode-toggle";
import UserMenu from "./user-menu";

const NAV_LINK_CLASS_NAME =
  "text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg px-3 py-1.5 text-sm font-normal outline-offset-4 transition-colors duration-150";

export default function Header() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const links = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
  ] as const;

  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
        <Link href="/" className="rounded-md outline-offset-4">
          <BrandLogo />
        </Link>
        <nav
          aria-label="Main"
          className="order-last flex w-full items-center gap-1 sm:order-none sm:w-auto"
        >
          {links.map(({ to, label }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                href={to}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  NAV_LINK_CLASS_NAME,
                  isActive && "bg-muted text-foreground font-medium"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          {session ? (
            <UserMenu />
          ) : (
            !isPending && (
              <Link
                href="/sign-in"
                aria-current={pathname === "/sign-in" ? "page" : undefined}
                className={cn(
                  NAV_LINK_CLASS_NAME,
                  "hidden sm:inline-flex",
                  pathname === "/sign-in" &&
                    "bg-muted text-foreground font-medium"
                )}
              >
                Sign in
              </Link>
            )
          )}
        </div>
      </div>
    </header>
  );
}
