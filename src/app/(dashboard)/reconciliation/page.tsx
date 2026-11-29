import { Suspense } from "react";
import { ReconciliationOverview } from "@/features/reconciliation/components/reconciliation-overview";

export default function ReconciliationPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">
            Loading reconciliation...
          </p>
        }
      >
        <ReconciliationOverview />
      </Suspense>
    </div>
  );
}
