"use client";

import { Button } from "@/components/ui/button";
import { mockTransactions } from "@/features/transactions/data/transactions";
import { exportTransactions } from "@/features/transactions/utils/export-transactions";

export function ExportReportButton() {
  const handleExport = () => {
    const csv = exportTransactions(mockTransactions);
    console.log(csv);
  };
  return (
    <Button type="button" onClick={handleExport}>
      Export report
    </Button>
  );
}
