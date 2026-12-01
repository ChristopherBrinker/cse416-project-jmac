import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@cse416-project-jmac/ui/components/card";

import type { EvaluationJob } from "@/lib/evaluations";

const STATS = [
  {
    label: "Awaiting funding",
    status: "created",
    detail: "Connect a wallet to start",
  },
  {
    label: "Active evaluations",
    status: "funded",
    detail: "Funded and awaiting results",
  },
  {
    label: "Completed evaluations",
    status: "succeeded",
    detail: "Accepted on-chain",
  },
  {
    label: "Failed evaluations",
    status: "failed",
    detail: "Disagreed or timed out",
  },
] as const;

export function StatsOverview({
  jobs,
  loading,
}: {
  jobs: EvaluationJob[];
  loading: boolean;
}) {
  return (
    <section
      aria-label="Evaluation summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {STATS.map(({ label, status, detail }) => (
        <Card key={status} size="sm" className="gap-2 rounded-xl py-4">
          <CardHeader className="px-5">
            <CardTitle className="text-muted-foreground text-xs font-normal">
              {label}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 px-5">
            <p className="text-3xl leading-none font-medium tracking-[-0.02em] tabular-nums">
              {loading
                ? "—"
                : jobs.filter((job) => job.status === status).length}
            </p>
            <p className="text-muted-foreground text-xs">{detail}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
