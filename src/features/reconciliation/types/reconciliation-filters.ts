import type { ReconciliationStatus } from "../data/reconciliation";

export type StatusFilter = "All" | ReconciliationStatus;
export type ReviewFilter = "All" | "Open" | "Resolved";
