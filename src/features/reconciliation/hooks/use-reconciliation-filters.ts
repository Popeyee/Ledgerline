"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type {
  ReviewFilter,
  StatusFilter,
} from "../types/reconciliation-filters";

function isValidStatus(
  value: string | null,
): value is Exclude<StatusFilter, "All"> {
  return (
    value === "Matched" || value === "Unmatched" || value === "Needs review"
  );
}

function isValidReviewFilter(
  value: string | null,
): value is Exclude<ReviewFilter, "All"> {
  return value === "Open" || value === "Resolved";
}

export function useReconciliationFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read the committed filter values from the URL.
  const urlSearch = searchParams.get("search") ?? "";
  const urlStatus = searchParams.get("status");
  const urlReview = searchParams.get("review");

  // Convert untrusted URL strings into supported filter values.
  const statusFilter: StatusFilter = isValidStatus(urlStatus)
    ? urlStatus
    : "All";

  const reviewFilter: ReviewFilter = isValidReviewFilter(urlReview)
    ? urlReview
    : "All";

  // Keep the user's current search draft separate from the URL value.
  const [searchDraft, setSearchDraft] = useState({
    value: urlSearch,
    urlValue: urlSearch,
  });

  // Browser back/forward navigation takes precedence over an old draft.
  const searchInput =
    searchDraft.urlValue === urlSearch ? searchDraft.value : urlSearch;

  // Remove invalid URL parameters in one navigation.
  useEffect(() => {
    const hasInvalidStatus = urlStatus !== null && !isValidStatus(urlStatus);

    const hasInvalidReview =
      urlReview !== null && !isValidReviewFilter(urlReview);

    if (!hasInvalidStatus && !hasInvalidReview) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());

    if (hasInvalidStatus) {
      params.delete("status");
    }

    if (hasInvalidReview) {
      params.delete("review");
    }

    const query = params.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;

    router.replace(nextUrl, { scroll: false });
  }, [pathname, router, searchParams, urlStatus, urlReview]);

  // Centralize URL updates so all filter interactions follow the same rules.
  const updateUrlFilters = useCallback(
    (
      search: string,
      status: StatusFilter,
      review: ReviewFilter,
      history: "push" | "replace" = "replace",
    ) => {
      const params = new URLSearchParams(searchParams.toString());

      if (search.trim()) {
        params.set("search", search);
      } else {
        params.delete("search");
      }

      if (status !== "All") {
        params.set("status", status);
      } else {
        params.delete("status");
      }

      if (review !== "All") {
        params.set("review", review);
      } else {
        params.delete("review");
      }

      const query = params.toString();
      const nextUrl = query ? `${pathname}?${query}` : pathname;

      if (history === "push") {
        router.push(nextUrl, { scroll: false });
      } else {
        router.replace(nextUrl, { scroll: false });
      }
    },
    [pathname, router, searchParams],
  );

  // Update the URL only after the user stops typing.
  useEffect(() => {
    if (searchInput === urlSearch) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      updateUrlFilters(searchInput, statusFilter, reviewFilter, "replace");
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput, urlSearch, statusFilter, reviewFilter, updateUrlFilters]);

  // Called by the search input.
  function handleSearchChange(value: string) {
    setSearchDraft({
      value,
      urlValue: urlSearch,
    });
  }

  // Filter selections create browser history entries.
  function handleStatusChange(value: StatusFilter) {
    updateUrlFilters(searchInput, value, reviewFilter, "push");
  }

  function handleReviewChange(value: ReviewFilter) {
    updateUrlFilters(searchInput, statusFilter, value, "push");
  }

  function handleClearFilters() {
    setSearchDraft({
      value: "",
      urlValue: urlSearch,
    });

    updateUrlFilters("", "All", "All", "push");
  }

  const hasActiveFilters =
    urlSearch.trim().length > 0 ||
    statusFilter !== "All" ||
    reviewFilter !== "All";

  return {
    searchInput,
    statusFilter,
    reviewFilter,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleReviewChange,
    handleClearFilters,
  };
}
