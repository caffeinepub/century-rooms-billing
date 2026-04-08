import { c as createLucideIcon, a as useNavigate, r as reactExports, j as jsxRuntimeExports, b as Button, F as FileText, l as SaleStatus, P as PaymentMethod, k as Skeleton, m as Badge } from "./index-DXllZRCA.js";
import { u as ue } from "./index-MX6j_pF_.js";
import { I as Input } from "./input-DTSHs6aR.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, f as exportCustomersToCSV } from "./csvExport-BMAMfu0_.js";
import { u as useListInvoices, D as Download } from "./useInvoices-qHszBEQ0.js";
import { u as useListSales, a as useFinishSale, b as useGenerateInvoice } from "./useSales-HiEM4OSs.js";
import { S as Search } from "./search-B2-o_2g4.js";
import "./useMutation-C0uEEjz6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
}
function getSaleTotal(sale) {
  return sale.items.reduce((sum, item) => sum + item.total, 0);
}
function StatusBadge({ status }) {
  if (status === SaleStatus.completed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100", children: "Completed" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100", children: "Pending" });
}
const SKELETON_CELLS = [
  "sl",
  "customer",
  "phone",
  "room",
  "total",
  "status",
  "actions"
];
function SaleRowSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: SKELETON_CELLS.map((cell) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, cell)) });
}
function SalesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = reactExports.useState("");
  const [finishingId, setFinishingId] = reactExports.useState(null);
  const { data: sales, isLoading, isError } = useListSales();
  const finishSale = useFinishSale();
  const generateInvoice = useGenerateInvoice();
  const { data: invoices = [] } = useListInvoices();
  const filtered = (sales ?? []).filter((s) => {
    const q = search.toLowerCase();
    return s.customerName.toLowerCase().includes(q) || s.phoneNumber.includes(q);
  });
  async function handleFinishSale(sale) {
    setFinishingId(sale.id);
    try {
      await finishSale.mutateAsync(sale.id);
      const invoice = await generateInvoice.mutateAsync({
        saleId: sale.id,
        taxPercent: 0,
        paymentMethod: PaymentMethod.cash
      });
      if (invoice) {
        ue.success("Sale completed! Redirecting to invoice…");
        navigate({
          to: "/invoices/$id",
          params: { id: invoice.id.toString() }
        });
      } else {
        ue.error("Invoice generation failed.");
      }
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to finish sale."
      );
    } finally {
      setFinishingId(null);
    }
  }
  function handleDownloadCSV() {
    exportCustomersToCSV(sales ?? [], invoices);
    ue.success("Customer data exported to CSV.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Sales" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage room bookings and generate invoices" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "new-sale-btn",
          onClick: () => navigate({ to: "/sales/new" }),
          className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 16 }),
            "New Sale"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm w-full sm:w-auto sm:flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 16,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "sales-search",
            placeholder: "Search by customer or phone…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "download-customers-csv-sales",
          onClick: handleDownloadCSV,
          disabled: isLoading || (sales ?? []).length === 0,
          className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shrink-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 }),
            "Download CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg overflow-hidden shadow-invoice", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "#" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground hidden md:table-cell", children: "Room Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground text-right hidden sm:table-cell", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableBody, { children: [
        isLoading && ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SaleRowSkeleton, {}, k)),
        !isLoading && isError && /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          TableCell,
          {
            colSpan: 7,
            className: "text-center py-12 text-destructive",
            children: "Failed to load sales. Please try again."
          }
        ) }),
        !isLoading && !isError && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 7, className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "sales-empty-state",
            className: "flex flex-col items-center gap-3 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 28, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: search ? "No matching sales" : "No sales yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: search ? "Try a different search term." : "Create your first sale to get started." }),
              !search && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => navigate({ to: "/sales/new" }),
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 mt-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 14, className: "mr-1" }),
                    "New Sale"
                  ]
                }
              )
            ]
          }
        ) }) }),
        !isLoading && !isError && filtered.map((sale, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": `sale-row-${sale.id}`,
            className: idx % 2 === 0 ? "bg-background" : "bg-muted/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-muted-foreground text-sm", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground", children: sale.customerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground", children: sale.phoneNumber }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden md:table-cell text-muted-foreground max-w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: sale.items.map((i) => i.roomDescription).join(", ") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden sm:table-cell text-right font-medium text-foreground", children: formatCurrency(getSaleTotal(sale)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: sale.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                sale.status === SaleStatus.pending && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      "data-ocid": `edit-sale-${sale.id}`,
                      onClick: () => navigate({
                        to: "/sales/new",
                        search: { editId: sale.id.toString() }
                      }),
                      "aria-label": "Edit sale",
                      className: "text-muted-foreground hover:text-foreground h-8 w-8",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      "data-ocid": `finish-sale-${sale.id}`,
                      onClick: () => handleFinishSale(sale),
                      disabled: finishingId === sale.id,
                      className: "bg-primary text-primary-foreground hover:bg-primary/90 h-8 text-xs px-3",
                      children: finishingId === sale.id ? "…" : "Finish Sale"
                    }
                  )
                ] }),
                sale.status === SaleStatus.completed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    "data-ocid": `view-invoice-${sale.id}`,
                    onClick: () => {
                      const inv = invoices.find(
                        (i) => i.saleId === sale.id
                      );
                      if (inv) {
                        navigate({
                          to: "/invoices/$id",
                          params: { id: inv.id.toString() }
                        });
                      } else {
                        navigate({ to: "/invoices" });
                      }
                    },
                    className: "h-8 text-xs px-3 gap-1 border-primary/40 text-primary hover:bg-primary/10",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 12 }),
                      "Invoice"
                    ]
                  }
                )
              ] }) })
            ]
          },
          sale.id.toString()
        ))
      ] })
    ] }) })
  ] });
}
export {
  SalesPage as default
};
