import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  IndianRupee,
  Receipt,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDashboardTotals, useMonthlyBreakdown } from "../hooks/useDashboard";
import type { DateRangeFilter } from "../types";

// ─── KPI Card ──────────────────────────────────────────────────────────────────

interface KpiCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  variant?: "default" | "profit" | "loss";
  loading?: boolean;
}

function KpiCard({
  title,
  value,
  icon,
  variant = "default",
  loading,
}: KpiCardProps) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

  const colorClass =
    variant === "profit"
      ? "text-emerald-600"
      : variant === "loss"
        ? "text-destructive"
        : "text-foreground";

  if (loading) {
    return (
      <Card data-ocid="dashboard-kpi-skeleton">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-32" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className="transition-smooth hover:shadow-md"
      data-ocid={`dashboard-kpi-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="rounded-full p-2 bg-primary/10 text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <p className={`text-2xl font-display font-bold ${colorClass}`}>
          {formatted}
        </p>
      </CardContent>
    </Card>
  );
}

// ─── Chart skeleton ────────────────────────────────────────────────────────────

function ChartSkeleton() {
  return (
    <div className="space-y-3" data-ocid="dashboard-chart-skeleton">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

// ─── Custom tooltip ────────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-sm">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map((item) => (
        <p key={item.name} style={{ color: item.color }}>
          {item.name}:{" "}
          <span className="font-medium">
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(item.value)}
          </span>
        </p>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [activeFilter, setActiveFilter] = useState<DateRangeFilter | null>(
    null,
  );

  const {
    data: totals,
    isLoading: totalsLoading,
    isError: totalsError,
  } = useDashboardTotals(activeFilter);

  const {
    data: monthly,
    isLoading: monthlyLoading,
    isError: monthlyError,
  } = useMonthlyBreakdown();

  function handleApplyFilter() {
    if (startDate || endDate) {
      setActiveFilter({
        startDate: startDate || "",
        endDate: endDate || "",
      });
    } else {
      setActiveFilter(null);
    }
  }

  function handleClearFilter() {
    setStartDate("");
    setEndDate("");
    setActiveFilter(null);
  }

  const profitVariant = !totals
    ? "default"
    : totals.netProfit >= 0
      ? "profit"
      : "loss";

  const chartData = (monthly ?? []).map((m) => ({
    month: m.month,
    Sales: Number(m.salesTotal),
    Purchases: Number(m.purchasesTotal),
    Expenses: Number(m.expensesTotal),
  }));

  return (
    <div className="space-y-8 p-6" data-ocid="dashboard-page">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Business overview for Century Rooms
        </p>
      </div>

      {/* Date Filter */}
      <Card className="bg-card" data-ocid="dashboard-date-filter">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4 text-primary" />
            Filter by Date Range
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1">
              <Label
                htmlFor="start-date"
                className="text-xs text-muted-foreground"
              >
                From
              </Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-40"
                data-ocid="dashboard-start-date"
              />
            </div>
            <div className="space-y-1">
              <Label
                htmlFor="end-date"
                className="text-xs text-muted-foreground"
              >
                To
              </Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-40"
                data-ocid="dashboard-end-date"
              />
            </div>
            <Button
              onClick={handleApplyFilter}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="dashboard-apply-filter"
            >
              Apply
            </Button>
            {activeFilter && (
              <Button
                variant="outline"
                onClick={handleClearFilter}
                data-ocid="dashboard-clear-filter"
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      {totalsError ? (
        <Card
          className="border-destructive bg-destructive/5"
          data-ocid="dashboard-kpi-error"
        >
          <CardContent className="pt-6">
            <p className="text-destructive text-sm">
              Failed to load totals. Please refresh and try again.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard
            title="Total Sales"
            value={Number(totals?.totalSales ?? 0)}
            icon={<IndianRupee className="h-4 w-4" />}
            loading={totalsLoading}
          />
          <KpiCard
            title="Total Purchases"
            value={Number(totals?.totalPurchases ?? 0)}
            icon={<ShoppingCart className="h-4 w-4" />}
            loading={totalsLoading}
          />
          <KpiCard
            title="Total Expenses"
            value={Number(totals?.totalExpenses ?? 0)}
            icon={<Receipt className="h-4 w-4" />}
            loading={totalsLoading}
          />
          <KpiCard
            title="Net Profit"
            value={Number(totals?.netProfit ?? 0)}
            icon={
              (totals?.netProfit ?? 0) >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )
            }
            variant={profitVariant}
            loading={totalsLoading}
          />
        </div>
      )}

      {/* Monthly Chart */}
      <Card className="bg-card" data-ocid="dashboard-monthly-chart">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Monthly Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyError ? (
            <p
              className="text-destructive text-sm"
              data-ocid="dashboard-chart-error"
            >
              Failed to load chart data. Please refresh and try again.
            </p>
          ) : monthlyLoading ? (
            <ChartSkeleton />
          ) : chartData.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-48 text-muted-foreground"
              data-ocid="dashboard-chart-empty"
            >
              <p className="text-sm">No data available yet.</p>
              <p className="text-xs mt-1">
                Create sales, purchases, or expenses to see the chart.
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={chartData}
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  tick={{
                    fontSize: 12,
                    fill: "oklch(var(--muted-foreground))",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{
                    fontSize: 12,
                    fill: "oklch(var(--muted-foreground))",
                  }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) =>
                    new Intl.NumberFormat("en-IN", {
                      notation: "compact",
                      currency: "INR",
                      style: "currency",
                      maximumFractionDigits: 1,
                    }).format(v)
                  }
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12 }}
                  iconType="circle"
                  iconSize={8}
                />
                <Bar dataKey="Sales" fill="#800000" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Purchases" fill="#b84c4c" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expenses" fill="#d4a0a0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
