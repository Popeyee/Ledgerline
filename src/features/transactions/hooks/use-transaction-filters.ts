import { useRouter } from "next/navigation";
import { StatusFilter } from "../types/transaction-filters";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { TransactionStatus } from "../data/transactions";

function isValidStatus(value: string | null): value is TransactionStatus {
  return value === "Completed" || value === "Pending" || value === "Failed";
}

export function useTransactionFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlStatus = searchParams.get("status");

  const statusFilter: StatusFilter = isValidStatus(urlStatus)
    ? urlStatus
    : "All";

  useEffect(() => {
    if (urlStatus === null || isValidStatus(urlStatus)) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("status");

    const query = params.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;

    router.replace(nextUrl, { scroll: false });
  }, [pathname, router, searchParams, urlStatus]);

  const [searchInput, setSearchInput] = useState(urlSearch);
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelSearchDebounce() {
    if (debounceTimeoutRef.current !== null) {
      clearTimeout(debounceTimeoutRef.current);
      debounceTimeoutRef.current = null;
    }
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setSearchInput(urlSearch);
    }, 0);

    return () => window.clearTimeout(handle);
  }, [urlSearch]);

  const updateUrlFilters = useCallback(
    (nextSearch: string, nextStatus: StatusFilter) => {
      const params = new URLSearchParams(searchParams.toString());

      const normalizedSearch = nextSearch.trim();

      if (normalizedSearch) {
        params.set("search", normalizedSearch);
      } else {
        params.delete("search");
      }

      if (nextStatus !== "All") {
        params.set("status", nextStatus);
      } else {
        params.delete("status");
      }

      const query = params.toString();
      const nextUrl = query ? `${pathname}?${query}` : pathname;
      const currentQuery = searchParams.toString();
      const currentUrl = currentQuery
        ? `${pathname}?${currentQuery}`
        : pathname;

      if (nextUrl !== currentUrl) {
        router.replace(nextUrl, { scroll: false });
      }
    },
    [pathname, router, searchParams],
  );

  // Debounce changes to the search input before updating the URL.
  useEffect(() => {
    if (searchInput === urlSearch) return;

    const timeoutId = setTimeout(() => {
      updateUrlFilters(searchInput, statusFilter);
      debounceTimeoutRef.current = null;
    }, 300);

    debounceTimeoutRef.current = timeoutId;

    return () => {
      clearTimeout(timeoutId);

      if (debounceTimeoutRef.current === timeoutId) {
        debounceTimeoutRef.current = null;
      }
    };
  }, [searchInput, urlSearch, statusFilter, updateUrlFilters]);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
  };
  const handleStatusChange = (value: StatusFilter) => {
    cancelSearchDebounce();
    updateUrlFilters(searchInput, value);
  };
  const handleClearFilters = () => {
    cancelSearchDebounce();
    setSearchInput("");
    updateUrlFilters("", "All");
  };

  return {
    searchInput,
    statusFilter,
    urlSearch,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
  };
}
