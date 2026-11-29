import { CurrentDate } from "./current-date";
import { Suspense } from "react";
import { ExportReportButton } from "./export-report-button";

export function OverviewHeader() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">Loading date...</p>
          }
        >
          <CurrentDate />
        </Suspense>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Monitor your financial activity and account performance.
        </p>
      </div>

      <ExportReportButton />
    </header>
  );
}
