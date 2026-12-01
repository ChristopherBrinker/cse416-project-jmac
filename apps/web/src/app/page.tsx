import { Button } from "@cse416-project-jmac/ui/components/button";
import {
  ArrowUpRight,
  CircleCheckIcon,
  ReceiptTextIcon,
  ShieldCheckIcon,
} from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Upload private benchmark",
    description:
      "Store questions and answer keys off-chain and anchor the dataset by its SHA-256 digest",
  },
  {
    number: "02",
    title: "Fund escrow via wallet",
    description:
      "Two approved providers run deterministic inference and commit salted output digests",
  },
  {
    number: "03",
    title: "Verify receipt on-chain",
    description:
      "Matching reveals release payment and verify the score directly against the contract; mismatches refund in full",
  },
] as const;

const RECEIPT_CHECKS = [
  "Spec hash recomputed from benchmark SHA-256 and model ID matches contract",
  "Completion transaction emitted this job's JobComplete event",
  "Two independent providers revealed identical ordered prediction digests",
] as const;

const RECEIPT_FIELDS = [
  { label: "Model", value: "SmolLM2-135M-Instruct", mono: false },
  { label: "Benchmark SHA-256", value: "dc01d803…47c08c", mono: true },
  { label: "Spec hash", value: "0x051bd1…0a342", mono: true },
  { label: "Output digest", value: "0xbe98b0…35898", mono: true },
  { label: "Providers", value: "0x3C44…93BC · 0x90F7…b906", mono: true },
] as const;

function HeroReceiptPreview() {
  return (
    <aside
      aria-label="Sample verified evaluation receipt"
      className="bg-card rounded-2xl border p-6 shadow-[0_8px_24px_rgb(17_24_39/0.06)] dark:shadow-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <ReceiptTextIcon
            className="text-muted-foreground size-4"
            aria-hidden="true"
          />
          Evaluation receipt
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600/25 bg-emerald-600/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-400">
          <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
          Accepted · 2/2 matched
        </span>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-4xl leading-none font-medium tracking-[-0.02em] tabular-nums">
            66.7%
          </p>
          <p className="text-muted-foreground mt-2 text-xs tabular-nums">
            Accuracy 0.667 · 2 of 3 items correct · 0.0005 ETH escrow settled
          </p>
        </div>
        <span className="text-muted-foreground shrink-0 font-mono text-xs whitespace-nowrap">
          chain 31337
        </span>
      </div>

      <ul className="bg-muted/60 mt-5 space-y-2 rounded-lg border p-3.5 text-xs">
        {RECEIPT_CHECKS.map((check) => (
          <li key={check} className="flex items-start gap-2">
            <CircleCheckIcon
              className="mt-px size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span className="text-foreground/90">{check}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid gap-2.5 border-t pt-4 text-xs">
        {RECEIPT_FIELDS.map(({ label, value, mono }) => (
          <div
            key={label}
            className="grid gap-0.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-3"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd
              className={
                mono
                  ? "truncate font-mono sm:text-right"
                  : "truncate sm:text-right"
              }
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="text-muted-foreground mt-4 border-t pt-3 text-xs">
        Questions, answer keys, and per-item predictions never reach the chain
      </p>
    </aside>
  );
}

export default function Home() {
  return (
    <main className="animate-page-enter mx-auto flex w-full max-w-7xl flex-col px-6">
      <section
        aria-labelledby="home-title"
        className="grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100svh-14rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16 lg:py-20"
      >
        <div>
          <h1
            id="home-title"
            className="max-w-2xl text-4xl leading-[1.04] font-medium tracking-[-0.03em] text-balance sm:text-6xl"
          >
            Benchmark AI models on private datasets
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            Two independent providers evaluate your pinned model off-chain,
            commit salted prediction digests, and settle on-chain. Your
            questions and answer keys stay private.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              className="bg-brand text-brand-foreground hover:bg-brand-hover focus-visible:ring-brand focus-visible:ring-offset-background h-11 gap-3 rounded-lg px-5 text-sm focus-visible:ring-2 focus-visible:ring-offset-2"
              size="lg"
              nativeButton={false}
              render={<Link href="/dashboard" />}
            >
              Start benchmarking
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-lg px-5 text-sm"
              nativeButton={false}
              render={<Link href="/sign-in" />}
            >
              Sign in
            </Button>
          </div>
        </div>
        <HeroReceiptPreview />
      </section>

      <section
        aria-label="How Private by JMAC works"
        className="bg-card grid rounded-xl border sm:grid-cols-3"
      >
        {STEPS.map(({ number, title, description }) => (
          <div
            key={number}
            className="border-b p-6 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
          >
            <p className="text-brand font-mono text-xs font-medium">{number}</p>
            <h2 className="mt-3 text-sm font-medium">{title}</h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-6">
              {description}
            </p>
          </div>
        ))}
      </section>

      <footer className="text-muted-foreground py-8 text-xs">
        Private by JMAC
      </footer>
    </main>
  );
}
