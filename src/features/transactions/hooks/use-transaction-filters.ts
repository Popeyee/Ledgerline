import { useRouter } from "next/navigation";
import { StatusFilter } from "../types/transactionTypes";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  isValidDirection,
  isValidSortBy,
  isValidStatus,
} from "../utils/transaction-validation";
import {
  directionSchema,
  sortSchema,
  statusSchema,
} from "../schemas/transaction-query-schema";

export function useTransactionFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlStatus = searchParams.get("status");
  const urlSortBy = searchParams.get("sortBy");
  const urlDirection = searchParams.get("direction");
  const sortBy = sortSchema.parse(urlSortBy);
  const sortDirection = directionSchema.parse(urlDirection);
  const statusFilter = statusSchema.parse(urlStatus);

  function handleSortChange(value: "date" | "amount") {
    const params = new URLSearchParams(searchParams.toString());

    if (value === sortBy) {
      params.set("direction", sortDirection === "desc" ? "asc" : "desc");
    } else {
      params.set("sortBy", value);
      params.set("direction", "desc");
    }
    params.delete("page");
    const query = params.toString();
    const currentUrl = query ? `${pathname}?${query}` : pathname;
    router.push(currentUrl);
  }

  useEffect(() => {
    if (urlStatus === null || statusSchema.safeParse(urlStatus)) {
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
      params.delete("page");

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
    sortBy,
    sortDirection,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handleSortChange,
  };
}
