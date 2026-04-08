import { c as createLucideIcon, j as jsxRuntimeExports, X, l as cn, a as useNavigate, u as useAuth, r as reactExports, b as Button, F as FileText, m as SaleStatus, k as Skeleton, n as Badge, P as PaymentMethod } from "./index-TIVMaTL7.js";
import { u as ue } from "./index-FLF_CYvU.js";
import { R as Root, C as Content, a as Close, T as Title, D as Description, P as Portal, O as Overlay, b as Trash2 } from "./index-Vih1nghq.js";
import { I as Input } from "./input-BtHyLr-g.js";
import { L as Label } from "./label-C3JCkOZ-.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BqUmm5sW.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, f as exportCustomersToCSV } from "./csvExport-DDF2ZoQt.js";
import { u as useListInvoices, D as Download } from "./useInvoices-8q_n-BfK.js";
import { u as useListSales, a as useFinishSale, b as useGenerateInvoice, c as useDeleteSale } from "./useSales-BGznGNbz.js";
import { PAYMENT_MODE_OPTIONS } from "./SalesFormPage-JZKCocAY.js";
import { S as Search } from "./search-B06telnf.js";
import "./index-CN7T9Jas.js";
import "./useMutation-CM5RyAkx.js";
import "./card-BM98SVaL.js";
import "./arrow-left-DMjJRHfj.js";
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
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogFooter({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description,
    {
      "data-slot": "dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function toBackendPaymentMethod(mode) {
  if (mode === "gpay" || mode === "upi") return PaymentMethod.gpay;
  return PaymentMethod.cash;
}
function paymentModeLabel(mode) {
  const found = PAYMENT_MODE_OPTIONS.find((o) => o.value === mode);
  return found ? found.label : mode.charAt(0).toUpperCase() + mode.slice(1);
}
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
function PaymentModeBadge({ mode }) {
  const isGpay = mode === "gpay" || mode === "upi";
  const isCard = mode === "card" || mode === "netbanking";
  const className = isGpay ? "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100" : isCard ? "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-100" : "bg-green-100 text-green-700 border-green-200 hover:bg-green-100";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `text-xs font-semibold uppercase ${className}`, children: paymentModeLabel(mode) });
}
const SKELETON_CELLS = [
  "sl",
  "customer",
  "phone",
  "room",
  "total",
  "payment",
  "status",
  "actions"
];
function SaleRowSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: SKELETON_CELLS.map((cell) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, cell)) });
}
function getStoredPaymentMode(saleId) {
  return localStorage.getItem(`paymentMode_${saleId.toString()}`) ?? "cash";
}
function SalesPage() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [search, setSearch] = reactExports.useState("");
  const [filterMode, setFilterMode] = reactExports.useState("all");
  const [finishingId, setFinishingId] = reactExports.useState(null);
  const [finishSaleTarget, setFinishSaleTarget] = reactExports.useState(null);
  const [finishPaymentMode, setFinishPaymentMode] = reactExports.useState("cash");
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const { data: sales, isLoading, isError } = useListSales();
  const finishSale = useFinishSale();
  const generateInvoice = useGenerateInvoice();
  const deleteSale = useDeleteSale();
  const { data: invoices = [] } = useListInvoices();
  const filtered = (sales ?? []).filter((s) => {
    const q = search.toLowerCase();
    const matchesSearch = s.customerName.toLowerCase().includes(q) || s.phoneNumber.includes(q);
    if (!matchesSearch) return false;
    if (filterMode === "all") return true;
    const storedMode = getStoredPaymentMode(s.id);
    return storedMode === filterMode;
  });
  function openFinishModal(sale) {
    const stored = getStoredPaymentMode(sale.id);
    setFinishPaymentMode(stored);
    setFinishSaleTarget(sale);
  }
  async function handleConfirmFinish() {
    if (!finishSaleTarget) return;
    const sale = finishSaleTarget;
    setFinishSaleTarget(null);
    setFinishingId(sale.id);
    try {
      await finishSale.mutateAsync(sale.id);
      const backendMethod = toBackendPaymentMethod(finishPaymentMode);
      const invoice = await generateInvoice.mutateAsync({
        saleId: sale.id,
        taxPercent: 0,
        paymentMethod: backendMethod
      });
      localStorage.setItem(
        `paymentMode_${sale.id.toString()}`,
        finishPaymentMode
      );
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
  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    const sale = deleteTarget;
    setDeleteTarget(null);
    try {
      await deleteSale.mutateAsync(sale.id);
      localStorage.removeItem(`paymentMode_${sale.id.toString()}`);
      ue.success(`Sale for ${sale.customerName} deleted.`);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to delete sale."
      );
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-wrap", children: [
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 15, className: "text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterMode, onValueChange: setFilterMode, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              "data-ocid": "filter-payment-mode",
              className: "w-[160px]",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Payment mode" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Payments" }),
            PAYMENT_MODE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value))
          ] })
        ] })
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground hidden lg:table-cell", children: "Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableBody, { children: [
        isLoading && ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SaleRowSkeleton, {}, k)),
        !isLoading && isError && /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          TableCell,
          {
            colSpan: 8,
            className: "text-center py-12 text-destructive",
            children: "Failed to load sales. Please try again."
          }
        ) }),
        !isLoading && !isError && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 8, className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "sales-empty-state",
            className: "flex flex-col items-center gap-3 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 28, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: search || filterMode !== "all" ? "No matching sales" : "No sales yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: search || filterMode !== "all" ? "Try a different search term or filter." : "Create your first sale to get started." }),
              !search && filterMode === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
        !isLoading && !isError && filtered.map((sale, idx) => {
          const storedMode = getStoredPaymentMode(sale.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentModeBadge, { mode: storedMode }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: sale.status }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                  sale.status === SaleStatus.pending && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      "data-ocid": `finish-sale-${sale.id}`,
                      onClick: () => openFinishModal(sale),
                      disabled: finishingId === sale.id,
                      className: "bg-primary text-primary-foreground hover:bg-primary/90 h-8 text-xs px-3",
                      children: finishingId === sale.id ? "…" : "Finish Sale"
                    }
                  ),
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
                  ),
                  isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      "data-ocid": `delete-sale-${sale.id}`,
                      onClick: () => setDeleteTarget(sale),
                      disabled: deleteSale.isPending,
                      className: "h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors",
                      "aria-label": `Delete sale for ${sale.customerName}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                    }
                  )
                ] }) })
              ]
            },
            sale.id.toString()
          );
        })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!finishSaleTarget,
        onOpenChange: (open) => {
          if (!open) setFinishSaleTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Confirm Payment Mode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
              "Select the payment method received from",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: finishSaleTarget == null ? void 0 : finishSaleTarget.customerName }),
              " ",
              "before generating the invoice."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "finish-payment-mode", className: "font-medium", children: [
              "Payment Mode ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: finishPaymentMode,
                onValueChange: (v) => setFinishPaymentMode(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "finish-payment-mode",
                      "data-ocid": "finish-payment-mode-select",
                      className: "w-full",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select payment mode" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PAYMENT_MODE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setFinishSaleTarget(null),
                "data-ocid": "finish-modal-cancel",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleConfirmFinish,
                "data-ocid": "finish-modal-confirm",
                className: "bg-primary text-primary-foreground hover:bg-primary/90",
                children: "Finish & Generate Invoice"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteTarget,
        onOpenChange: (open) => {
          if (!open) setDeleteTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 18, className: "text-destructive" }),
              "Delete Sale"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
              "Are you sure you want to delete the sale for",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: deleteTarget == null ? void 0 : deleteTarget.customerName }),
              "? This action cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setDeleteTarget(null),
                "data-ocid": "delete-modal-cancel",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleConfirmDelete,
                "data-ocid": "delete-modal-confirm",
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "mr-1.5" }),
                  "Delete"
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  SalesPage as default
};
