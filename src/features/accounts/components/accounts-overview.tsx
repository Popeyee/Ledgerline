"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/formatters";
import { mockAccounts } from "@/features/accounts/data/accounts";

import { useMemo, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { AccountType } from "@/features/accounts/data/accounts";

function getStatusClasses(status: string) {
  switch (status) {
    case "Connected":
      return "bg-emerald-100 text-emerald-800";
    case "Needs attention":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function AccountsOverview() {
  type AccountActionState = {
    message: string;
    kind: "success" | "error";
  };

  const [actionStates, setActionStates] = useState<
    Record<string, AccountActionState>
  >({});

  function handleSync(accountId: string) {
    setActionStates((current) => ({
      ...current,
      [accountId]: {
        kind: "success",
        message: "Sync requested. Live sync is not connected yet.",
      },
    }));
  }

  function handleReconnect(accountId: string) {
    setActionStates((current) => ({
      ...current,
      [accountId]: {
        kind: "success",
        message:
          "Reconnect requested. Bank authorization is not connected yet.",
      },
    }));
  }
  const totalBalance = mockAccounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  const connectedCount = mockAccounts.filter(
    (account) => account.connectionStatus === "Connected",
  ).length;

  const attentionCount = mockAccounts.filter(
    (account) => account.connectionStatus === "Needs attention",
  ).length;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlType = searchParams.get("type");

  const validTypes: AccountType[] = ["Checking", "Savings", "Credit"];

  const accountTypeFromUrl: AccountType | "all" =
    validTypes.find((type) => type === urlType) ?? "all";

  const [search, setSearch] = useState(urlSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(urlSearch);
  const [accountType, setAccountType] = useState<AccountType | "all">(
    accountTypeFromUrl,
  );

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    } else {
      params.delete("search");
    }

    if (accountType !== "all") {
      params.set("type", accountType);
    } else {
      params.delete("type");
    }

    const query = params.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;
    const currentUrl = searchParams.size
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    if (nextUrl !== currentUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [accountType, debouncedSearch, pathname, router, searchParams]);

  const filteredAccounts = useMemo(() => {
    const normalizedSearch = debouncedSearch.toLowerCase();

    return mockAccounts.filter((account) => {
      const matchesSearch = [
        account.institution,
        account.name,
        account.type,
        account.accountNumberLast4,
      ].some((value) => value.toLowerCase().includes(normalizedSearch));

      const matchesType = accountType === "all" || account.type === accountType;

      return matchesSearch && matchesType;
    });
  }, [debouncedSearch, accountType]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Net account balance
            </CardTitle>
          </CardHeader>
          <div className="flex flex-col gap-3 px-6 sm:flex-row">
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search accounts..."
              aria-label="Search accounts"
            />

            <Select
              value={accountType}
              onValueChange={(value) =>
                setAccountType(value as AccountType | "all")
              }
            >
              {" "}
              <SelectTrigger
                aria-label="Filter by account type"
                className="sm:w-48"
              >
                <SelectValue placeholder="Account type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All account types</SelectItem>
                <SelectItem value="Checking">Checking</SelectItem>
                <SelectItem value="Savings">Savings</SelectItem>
                <SelectItem value="Credit">Credit</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <CardContent>
            <p className="text-2xl font-semibold tracking-tight">
              {formatCurrency(totalBalance, "USD")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Across all listed accounts, including credit balances
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Connected accounts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold tracking-tight">
              {connectedCount}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Of {mockAccounts.length} total accounts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Needs attention
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold tracking-tight">
              {attentionCount}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Accounts with a connection issue
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Financial accounts</CardTitle>
          <p className="text-sm text-muted-foreground">
            Review balances and connection status for linked accounts.
          </p>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Account number</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last synced</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredAccounts.map((account) => (
                  <TableRow key={account.id}>
                    <TableCell>
                      <div className="font-medium">{account.institution}</div>
                      <div className="text-sm text-muted-foreground">
                        {account.name}
                      </div>
                    </TableCell>

                    <TableCell>{account.type}</TableCell>

                    <TableCell className="whitespace-nowrap font-mono text-sm">
                      •••• {account.accountNumberLast4}
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-right font-medium tabular-nums">
                      {formatCurrency(account.balance, account.currency)}
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClasses(account.connectionStatus)}`}
                      >
                        {account.connectionStatus}
                      </span>
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {account.lastSyncedAt
                        ? new Intl.DateTimeFormat("en-US", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(new Date(account.lastSyncedAt))
                        : "Not synced"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col items-start gap-2">
                        {account.connectionStatus === "Needs attention" ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleReconnect(account.id)}
                          >
                            Retry connection
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSync(account.id)}
                          >
                            Sync account
                          </Button>
                        )}

                        {actionStates[account.id] && (
                          <p
                            role="status"
                            className="max-w-56 text-xs text-muted-foreground"
                          >
                            {actionStates[account.id].message}
                          </p>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredAccounts.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No accounts match your search or selected type.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
