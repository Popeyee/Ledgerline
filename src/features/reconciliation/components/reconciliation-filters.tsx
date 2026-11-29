import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  ReviewFilter,
  StatusFilter,
} from "../types/reconciliation-filters";

type ReconciliationFiltersProps = {
  searchValue: string;
  statusFilter: StatusFilter;
  reviewFilter: ReviewFilter;
  hasActiveFilters: boolean;
  filteredCount: number;
  totalCount: number;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onReviewChange: (value: ReviewFilter) => void;
  onClearFilters: () => void;
};

export function ReconciliationFilters({
  searchValue,
  statusFilter,
  reviewFilter,
  hasActiveFilters,
  filteredCount,
  totalCount,
  onSearchChange,
  onStatusChange,
  onReviewChange,
  onClearFilters,
}: ReconciliationFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          aria-label="Search reconciliation records"
          placeholder="Search description, account, or transaction ID..."
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          className="sm:max-w-sm"
        />

        <Select
          value={statusFilter}
          onValueChange={(value) => {
            if (
              value === "All" ||
              value === "Matched" ||
              value === "Unmatched" ||
              value === "Needs review"
            ) {
              onStatusChange(value);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter reconciliation records by status"
            className="sm:w-48"
          >
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All">All statuses</SelectItem>
            <SelectItem value="Matched">Matched</SelectItem>
            <SelectItem value="Unmatched">Unmatched</SelectItem>
            <SelectItem value="Needs review">Needs review</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={reviewFilter}
          onValueChange={(value) => {
            if (value === "All" || value === "Open" || value === "Resolved") {
              onReviewChange(value);
            }
          }}
        >
          <SelectTrigger aria-label="Filter by review state">
            <SelectValue placeholder="Review state" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All">All review states</SelectItem>
            <SelectItem value="Open">Open</SelectItem>
            <SelectItem value="Resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          disabled={!hasActiveFilters && !searchValue}
          onClick={onClearFilters}
        >
          Clear filters
        </Button>
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground">
        Showing {filteredCount} of {totalCount} records
      </p>
    </div>
  );
}
