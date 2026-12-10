import { Button } from "@/components/ui/button";
import { TransactionPaginationProps } from "../types/transactionTypes";

export function TransactionPagination({
  page,
  totalPages,
  onPageChange,
}: TransactionPaginationProps) {
  const previousPage = page - 1;
  const nextPage = page + 1;
  return (
    <section>
      <Button
        type="button"
        aria-label="Go to previous page"
        disabled={page === 1}
        onClick={() => onPageChange(previousPage)}
      >
        Previous page
      </Button>
      <p>
        Page {page} of {totalPages}
      </p>
      <Button
        type="button"
        aria-label="Go to next page"
        disabled={nextPage === totalPages + 1}
        onClick={() => onPageChange(nextPage)}
      >
        Next page
      </Button>
    </section>
  );
}
