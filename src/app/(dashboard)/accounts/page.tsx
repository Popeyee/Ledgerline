import { Suspense } from "react";
import { AccountsOverview } from "@/features/accounts/components/accounts-overview";

export default function AccountsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Accounts</h1>
        <p className="text-sm text-muted-foreground">
          View balances and manage connected financial accounts.
        </p>
      </div>

      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">Loading accounts...</p>
        }
      >
        <AccountsOverview />
      </Suspense>
    </div>
  );
}
