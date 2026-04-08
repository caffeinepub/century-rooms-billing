import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  DollarSign,
  Receipt,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { useDashboardTotals, useMonthlyBreakdown } from "../hooks/useDashboard";
import type { DateRangeFilter, MonthlyBreakdown } from "../types";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function SummaryCardSkeleton() {
  return (
    <Card className="border-border">
      <CardContent className="pt-6">
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-8 w-32" />
      </CardContent>
    </Card>
  );
}

function TableRowSkeleton() {
  return (
    <tr>
      {[1, 2, 3, 4, 5].map((i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  );
}

interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  highlight?: boolean;
  colorClass?: string;
}

function SummaryCard({
  title,
  value,
  icon,
  highlight,
  colorClass,
}: SummaryCardProps) {
  return (
    <Card
      className={`border-border ${highlight ? "ring-2 ring-primary/30" : ""}`}
      data-ocid="profit-summary-card"
    >
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div
            className={`p-2 rounded-lg ${highlight ? "bg-primary/10" : "bg-muted"}`}
          >
            {icon}
          </div>
        </div>
        <p
          className={`text-2xl font-display font-bold ${colorClass ?? "text-foreground"}`}
        >
          {formatCurrency(value)}
        </p>
      </CardContent>
    </Card>
  );
}

function MonthlyTable({ data }: { data: MonthlyBreakdown[] }) {
  if (data.length === 0) {
    return (
      <div
        className="text-center py-12 text-muted-foreground"
        data-ocid="monthly-table-empty"
      >
        <Receipt className="mx-auto mb-3 opacity-40" size={40} />
        <p className="font-medium">No monthly data available</p>
        <p className="text-sm mt-1">
          Data will appear here once transactions are recorded.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" data-ocid="monthly-breakdown-table">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-4 py-3 text-left font-semibold text-foreground">
              Month
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Sales (₹)
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Purchases (₹)
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Expenses (₹)
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Profit (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => {
            const profit =
              row.salesTotal - row.purchasesTotal - row.expensesTotal;
            const isProfit = profit >= 0;
            return (
              <tr
                key={row.month}
                className={`border-b border-border transition-colors hover:bg-muted/20 ${idx % 2 === 0 ? "bg-background" : "bg-muted/10"}`}
              >
                <td className="px-4 py-3 font-medium text-foreground">
                  {row.month}
                </td>
                <td className="px-4 py-3 text-right text-foreground">
                  {formatCurrency(row.salesTotal)}
                </td>
                <td className="px-4 py-3 text-right text-foreground">
                  {formatCurrency(row.purchasesTotal)}
                </td>
                <td className="px-4 py-3 text-right text-foreground">
                  {formatCurrency(row.expensesTotal)}
                </td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={`font-semibold ${isProfit ? "text-emerald-600" : "text-destructive"}`}
                  >
                    {isProfit ? "+" : ""}
                    {formatCurrency(profit)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-primary/30 bg-muted/30">
            <td className="px-4 py-3 font-bold text-foreground">Total</td>
            <td className="px-4 py-3 text-right font-bold text-foreground">
              {formatCurrency(data.reduce((s, r) => s + r.salesTotal, 0))}
            </td>
            <td className="px-4 py-3 text-right font-bold text-foreground">
              {formatCurrency(data.reduce((s, r) => s + r.purchasesTotal, 0))}
            </td>
            <td className="px-4 py-3 text-right font-bold text-foreground">
              {formatCurrency(data.reduce((s, r) => s + r.expensesTotal, 0))}
            </td>
            <td className="px-4 py-3 text-right">
              {(() => {
                const total = data.reduce(
                  (s, r) =>
                    s + r.salesTotal - r.purchasesTotal - r.expensesTotal,
                  0,
                );
                return (
                  <span
                    className={`font-bold ${total >= 0 ? "text-emerald-600" : "text-destructive"}`}
                  >
                    {total >= 0 ? "+" : ""}
                    {formatCurrency(total)}
                  </span>
                );
              })()}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function ProfitLossPage() {
  const today = new Date().toISOString().split("T")[0];
  const firstOfYear = `${new Date().getFullYear()}-01-01`;

  const [startDate, setStartDate] = useState(firstOfYear);
  const [endDate, setEndDate] = useState(today);
  const [appliedFilter, setAppliedFilter] = useState<DateRangeFilter | null>(
    null,
  );

  const {
    data: totals,
    isLoading: totalsLoading,
    isError: totalsError,
  } = useDashboardTotals(appliedFilter);

  const {
    data: monthly = [],
    isLoading: monthlyLoading,
    isError: monthlyError,
  } = useMonthlyBreakdown();

  function applyFilter() {
    setAppliedFilter({ startDate, endDate });
  }

  function clearFilter() {
    setAppliedFilter(null);
  }

  const isProfit = (totals?.netProfit ?? 0) >= 0;

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Profit & Loss
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Financial summary for Century Rooms
          </p>
        </div>
        {appliedFilter && (
          <Badge
            variant="secondary"
            className="self-start sm:self-auto text-xs px-3 py-1"
          >
            {appliedFilter.startDate} — {appliedFilter.endDate}
          </Badge>
        )}
      </div>

      {/* Date range filter */}
      <Card className="border-border" data-ocid="date-filter-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground">
            Filter by Date Range
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="start-date"
                className="text-sm text-muted-foreground"
              >
                From
              </Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-44"
                data-ocid="filter-start-date"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="end-date"
                className="text-sm text-muted-foreground"
              >
                To
              </Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-44"
                data-ocid="filter-end-date"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={applyFilter}
                className="bg-primary text-primary-foreground"
                data-ocid="apply-filter-btn"
              >
                Apply
              </Button>
              {appliedFilter && (
                <Button
                  variant="outline"
                  onClick={clearFilter}
                  data-ocid="clear-filter-btn"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error state */}
      {(totalsError || monthlyError) && (
        <div
          className="flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive"
          data-ocid="error-state"
        >
          <AlertCircle size={20} />
          <p className="text-sm font-medium">
            Failed to load financial data. Please try again.
          </p>
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {totalsLoading ? (
          <>
            <SummaryCardSkeleton />
            <SummaryCardSkeleton />
            <SummaryCardSkeleton />
            <SummaryCardSkeleton />
          </>
        ) : (
          <>
            <SummaryCard
              title="Total Sales"
              value={totals?.totalSales ?? 0}
              icon={<TrendingUp size={18} className="text-primary" />}
            />
            <SummaryCard
              title="Total Purchases"
              value={totals?.totalPurchases ?? 0}
              icon={
                <ShoppingCart size={18} className="text-muted-foreground" />
              }
            />
            <SummaryCard
              title="Total Expenses"
              value={totals?.totalExpenses ?? 0}
              icon={<Receipt size={18} className="text-muted-foreground" />}
            />
            <SummaryCard
              title="Net Profit"
              value={totals?.netProfit ?? 0}
              icon={
                <DollarSign
                  size={18}
                  className={isProfit ? "text-emerald-600" : "text-destructive"}
                />
              }
              highlight
              colorClass={isProfit ? "text-emerald-600" : "text-destructive"}
            />
          </>
        )}
      </div>

      {/* Formula */}
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-lg bg-muted/40 border border-border text-sm text-muted-foreground"
        data-ocid="profit-formula"
      >
        <span className="font-medium text-foreground">Formula:</span>
        <span>Net Profit</span>
        <span className="text-primary font-bold">=</span>
        <span>Total Sales</span>
        <span className="text-primary font-bold">−</span>
        <span>Total Purchases</span>
        <span className="text-primary font-bold">−</span>
        <span>Total Expenses</span>
        {!totalsLoading && totals && (
          <Badge
            className={`ml-auto text-xs font-semibold ${isProfit ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-destructive/10 text-destructive border-destructive/20"}`}
            variant="outline"
          >
            {isProfit ? "Profitable" : "Loss"}
          </Badge>
        )}
      </div>

      {/* Monthly breakdown */}
      <Card className="border-border" data-ocid="monthly-breakdown-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground">
            Monthly Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {monthlyLoading ? (
            <div className="p-4 space-y-2">
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
            </div>
          ) : (
            <MonthlyTable data={monthly} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
