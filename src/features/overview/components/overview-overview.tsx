import React from "react";
import { OverviewHeader } from "./overview-header";
import { SummaryCards } from "./summary-cards";
import { RecentTransactions } from "./recent-transactions";

const OverviewOverview = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <OverviewHeader />
      <SummaryCards />
      <RecentTransactions />
    </div>
  );
};

export default OverviewOverview;
