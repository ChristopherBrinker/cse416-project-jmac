"use client";

import { Button } from "@cse416-project-jmac/ui/components/button";
import { Input } from "@cse416-project-jmac/ui/components/input";
import { Label } from "@cse416-project-jmac/ui/components/label";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { authClient } from "@/lib/auth-client";

export default function AuthForm({ signUp = false }: { signUp?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const title = signUp ? "Create account" : "Sign in";

  const submit = async (formData: FormData) => {
    setPending(true);
    setError(null);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    try {
      const result = signUp
        ? await authClient.signUp.email({
            email,
            password,
            name: String(formData.get("name") ?? ""),
          })
        : await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(result.error.message ?? "Authentication failed. Try again.");
        setPending(false);
        return;
      }
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Unable to connect. Please try again.");
    }
    setPending(false);
  };

  return (
    <main className="animate-page-enter mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20">
      <div>
        <h1 className="max-w-xl text-4xl leading-[1.06] font-medium tracking-[-0.03em] text-balance sm:text-5xl">
          {signUp ? "Create your JMAC account" : "Sign in to Private by JMAC"}
        </h1>
        <p className="text-muted-foreground mt-4 max-w-md text-base leading-relaxed">
          {signUp
            ? "Upload private benchmarks, fund on-chain evaluations, and inspect verified receipts"
            : "Manage private benchmarks, wallet-funded runs, and verified evaluation receipts"}
        </p>
      </div>
      <form
        action={submit}
        aria-labelledby="auth-title"
        aria-busy={pending}
        className="bg-card w-full max-w-md space-y-5 rounded-xl border p-6 shadow-xs sm:p-8 lg:max-w-none"
      >
        <h2
          id="auth-title"
          className="mb-6 text-xl font-medium tracking-[-0.015em]"
        >
          {title}
        </h2>
        {signUp && (
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm">
              Name
            </Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              className="h-11 rounded-lg px-3.5 text-base md:text-sm"
            />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className="h-11 rounded-lg px-3.5 text-base md:text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={signUp ? "new-password" : "current-password"}
            minLength={8}
            maxLength={128}
            required
            aria-describedby={signUp ? "password-hint" : undefined}
            className="h-11 rounded-lg px-3.5 text-base md:text-sm"
          />
          {signUp && (
            <p id="password-hint" className="text-muted-foreground text-xs">
              Use 8–128 characters
            </p>
          )}
        </div>
        {error && (
          <p
            role="alert"
            className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-3 text-sm"
          >
            {error}
          </p>
        )}
        <Button
          className="bg-brand text-brand-foreground hover:bg-brand-hover focus-visible:ring-brand focus-visible:ring-offset-background h-11 w-full justify-between gap-4 rounded-lg px-4 text-sm focus-visible:ring-2 focus-visible:ring-offset-2"
          type="submit"
          disabled={pending}
        >
          {pending ? "Please wait…" : title}
          <ArrowUpRight aria-hidden="true" />
        </Button>
        <p className="text-muted-foreground border-t pt-4 text-sm">
          {signUp ? "Already have an account? " : "New here? "}
          <Link
            className="text-foreground rounded-sm font-medium underline underline-offset-4 outline-offset-4 hover:no-underline"
            href={signUp ? "/sign-in" : "/sign-up"}
          >
            {signUp ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </form>
    </main>
  );
}
