"use client";

import { Button } from "@/components/ui/button";
import { mockTransactions } from "@/features/transactions/data/transactions";
import { exportTransactions } from "@/features/transactions/utils/export-transactions";

export function ExportReportButton() {
  const handleExport = () => {
    const csv = exportTransactions(mockTransactions);
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    document.body.appendChild(link);
    link.href = url;
    link.download = "transactions.csv";
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };
  return (
    <Button type="button" onClick={handleExport}>
      Export report
    </Button>
  );
}
