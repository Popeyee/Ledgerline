import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusFilter } from "../types/transaction-filters";

type TransactionsFiltersProps = {
  searchInput: string;
  statusFilter: StatusFilter;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onClearFilters: () => void;
};

const TransactionFilter = ({
  searchInput,
  statusFilter,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onClearFilters,
}: TransactionsFiltersProps) => {
  return (
    <section>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          aria-label="Search transactions by merchant"
          placeholder="Search merchants..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          className="sm:max-w-sm"
        />

        <Select
          value={statusFilter}
          onValueChange={(value) => {
            if (
              value === "All" ||
              value === "Completed" ||
              value === "Pending" ||
              value === "Failed"
            ) {
              onStatusChange(value);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter transactions by status"
            className="sm:w-44"
          >
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All">All statuses</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          disabled={!hasActiveFilters && !searchInput}
          onClick={onClearFilters}
        >
          Clear filters
        </Button>
      </div>
    </section>
  );
};

export default TransactionFilter;
