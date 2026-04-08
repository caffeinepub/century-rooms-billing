import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as Badge, b as Button, T as TrendingUp, S as ShoppingCart, h as Receipt, k as Skeleton } from "./index-DjqeBIie.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-C3yKw1Ev.js";
import { I as Input } from "./input-C1VvPzAS.js";
import { L as Label } from "./label-BCm65jz7.js";
import { u as useDashboardTotals, a as useMonthlyBreakdown } from "./useDashboard-U4s8VnGC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode);
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
function SummaryCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32" })
  ] }) });
}
function TableRowSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, i)) });
}
function SummaryCard({
  title,
  value,
  icon,
  highlight,
  colorClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: `border-border ${highlight ? "ring-2 ring-primary/30" : ""}`,
      "data-ocid": "profit-summary-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-2 rounded-lg ${highlight ? "bg-primary/10" : "bg-muted"}`,
              children: icon
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: `text-2xl font-display font-bold ${colorClass ?? "text-foreground"}`,
            children: formatCurrency(value)
          }
        )
      ] })
    }
  );
}
function MonthlyTable({ data }) {
  if (data.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "monthly-table-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "mx-auto mb-3 opacity-40", size: 40 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No monthly data available" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Data will appear here once transactions are recorded." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", "data-ocid": "monthly-breakdown-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Month" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Sales (₹)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Purchases (₹)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Expenses (₹)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-foreground", children: "Profit (₹)" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.map((row, idx) => {
      const profit = row.salesTotal - row.purchasesTotal - row.expensesTotal;
      const isProfit = profit >= 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: `border-b border-border transition-colors hover:bg-muted/20 ${idx % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: row.month }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-foreground", children: formatCurrency(row.salesTotal) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-foreground", children: formatCurrency(row.purchasesTotal) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-foreground", children: formatCurrency(row.expensesTotal) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `font-semibold ${isProfit ? "text-emerald-600" : "text-destructive"}`,
                children: [
                  isProfit ? "+" : "",
                  formatCurrency(profit)
                ]
              }
            ) })
          ]
        },
        row.month
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t-2 border-primary/30 bg-muted/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-bold text-foreground", children: "Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-bold text-foreground", children: formatCurrency(data.reduce((s, r) => s + r.salesTotal, 0)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-bold text-foreground", children: formatCurrency(data.reduce((s, r) => s + r.purchasesTotal, 0)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-bold text-foreground", children: formatCurrency(data.reduce((s, r) => s + r.expensesTotal, 0)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: (() => {
        const total = data.reduce(
          (s, r) => s + r.salesTotal - r.purchasesTotal - r.expensesTotal,
          0
        );
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `font-bold ${total >= 0 ? "text-emerald-600" : "text-destructive"}`,
            children: [
              total >= 0 ? "+" : "",
              formatCurrency(total)
            ]
          }
        );
      })() })
    ] }) })
  ] }) });
}
function ProfitLossPage() {
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const firstOfYear = `${(/* @__PURE__ */ new Date()).getFullYear()}-01-01`;
  const [startDate, setStartDate] = reactExports.useState(firstOfYear);
  const [endDate, setEndDate] = reactExports.useState(today);
  const [appliedFilter, setAppliedFilter] = reactExports.useState(
    null
  );
  const {
    data: totals,
    isLoading: totalsLoading,
    isError: totalsError
  } = useDashboardTotals(appliedFilter);
  const {
    data: monthly = [],
    isLoading: monthlyLoading,
    isError: monthlyError
  } = useMonthlyBreakdown();
  function applyFilter() {
    setAppliedFilter({ startDate, endDate });
  }
  function clearFilter() {
    setAppliedFilter(null);
  }
  const isProfit = ((totals == null ? void 0 : totals.netProfit) ?? 0) >= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 p-4 md:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Profit & Loss" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Financial summary for Century Rooms" })
      ] }),
      appliedFilter && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "secondary",
          className: "self-start sm:self-auto text-xs px-3 py-1",
          children: [
            appliedFilter.startDate,
            " — ",
            appliedFilter.endDate
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "date-filter-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Filter by Date Range" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "start-date",
              className: "text-sm text-muted-foreground",
              children: "From"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "start-date",
              type: "date",
              value: startDate,
              onChange: (e) => setStartDate(e.target.value),
              className: "w-44",
              "data-ocid": "filter-start-date"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "end-date",
              className: "text-sm text-muted-foreground",
              children: "To"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "end-date",
              type: "date",
              value: endDate,
              onChange: (e) => setEndDate(e.target.value),
              className: "w-44",
              "data-ocid": "filter-end-date"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: applyFilter,
              className: "bg-primary text-primary-foreground",
              "data-ocid": "apply-filter-btn",
              children: "Apply"
            }
          ),
          appliedFilter && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: clearFilter,
              "data-ocid": "clear-filter-btn",
              children: "Clear"
            }
          )
        ] })
      ] }) })
    ] }),
    (totalsError || monthlyError) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive",
        "data-ocid": "error-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Failed to load financial data. Please try again." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4", children: totalsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardSkeleton, {})
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          title: "Total Sales",
          value: (totals == null ? void 0 : totals.totalSales) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18, className: "text-primary" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          title: "Total Purchases",
          value: (totals == null ? void 0 : totals.totalPurchases) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18, className: "text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          title: "Total Expenses",
          value: (totals == null ? void 0 : totals.totalExpenses) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { size: 18, className: "text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          title: "Net Profit",
          value: (totals == null ? void 0 : totals.netProfit) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DollarSign,
            {
              size: 18,
              className: isProfit ? "text-emerald-600" : "text-destructive"
            }
          ),
          highlight: true,
          colorClass: isProfit ? "text-emerald-600" : "text-destructive"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-4 py-3 rounded-lg bg-muted/40 border border-border text-sm text-muted-foreground",
        "data-ocid": "profit-formula",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Formula:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Net Profit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold", children: "=" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Sales" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold", children: "−" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Purchases" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold", children: "−" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Expenses" }),
          !totalsLoading && totals && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: `ml-auto text-xs font-semibold ${isProfit ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-destructive/10 text-destructive border-destructive/20"}`,
              variant: "outline",
              children: isProfit ? "Profitable" : "Loss"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "monthly-breakdown-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Monthly Breakdown" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: monthlyLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableRowSkeleton, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableRowSkeleton, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableRowSkeleton, {})
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MonthlyTable, { data: monthly }) })
    ] })
  ] });
}
export {
  ProfitLossPage as default
};
