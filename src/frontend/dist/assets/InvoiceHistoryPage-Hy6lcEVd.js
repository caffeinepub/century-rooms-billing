import { a as useNavigate, r as reactExports, j as jsxRuntimeExports, b as Button, k as Skeleton, F as FileText, n as Badge } from "./index-TIVMaTL7.js";
import { u as ue } from "./index-FLF_CYvU.js";
import { I as Input } from "./input-BtHyLr-g.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, f as exportCustomersToCSV } from "./csvExport-DDF2ZoQt.js";
import { u as useListInvoices, a as useSearchInvoices, D as Download } from "./useInvoices-8q_n-BfK.js";
import { u as useListSales } from "./useSales-BGznGNbz.js";
import { S as Search } from "./search-B06telnf.js";
import { E as Eye } from "./eye-guIG3mkZ.js";
import "./useMutation-CM5RyAkx.js";
function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}
function formatInvoiceNumber(num) {
  const n = Number.parseInt(num, 10);
  return Number.isNaN(n) ? num : `#${String(n).padStart(4, "0")}`;
}
function PaymentBadge({ method }) {
  const isGpay = method === "gpay";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      className: `text-xs font-semibold px-2 py-0.5 ${isGpay ? "bg-blue-100 text-blue-700 border border-blue-200" : "bg-green-100 text-green-700 border border-green-200"}`,
      children: isGpay ? "GPay" : "Cash"
    }
  );
}
const LOADING_ROW_KEYS = ["r0", "r1", "r2", "r3", "r4"];
const LOADING_CELL_KEYS = ["c0", "c1", "c2", "c3", "c4", "c5", "c6"];
function LoadingRows() {
  return LOADING_ROW_KEYS.map((rowKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: LOADING_CELL_KEYS.map((cellKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, cellKey)) }, rowKey));
}
function EmptyState() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-16 gap-4",
      "data-ocid": "invoices-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-full flex items-center justify-center",
            style: { backgroundColor: "#80000018" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 28, style: { color: "#800000" } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-lg", children: "No invoices yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center max-w-xs", children: "Invoices are generated when you finish a sale. Go to Sales to create your first invoice." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => navigate({ to: "/sales" }),
            "data-ocid": "go-to-sales",
            className: "bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth mt-2",
            children: "Go to Sales"
          }
        )
      ]
    }
  );
}
function InvoiceRow({
  invoice,
  onView,
  onDownload
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      className: "cursor-pointer hover:bg-muted/50 transition-smooth",
      onClick: () => onView(invoice.id),
      "data-ocid": `invoice-row-${invoice.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono font-semibold text-primary", children: formatInvoiceNumber(invoice.invoiceNumber) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground", children: invoice.customerName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm", children: invoice.phoneNumber }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right font-semibold text-foreground", children: [
          "₹",
          invoice.finalTotal.toFixed(2)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm", children: formatDate(invoice.date) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentBadge, { method: invoice.paymentMethod }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 text-primary hover:text-primary/80 hover:bg-primary/10",
              onClick: (e) => {
                e.stopPropagation();
                onView(invoice.id);
              },
              "aria-label": `View invoice ${invoice.invoiceNumber}`,
              "data-ocid": `view-invoice-${invoice.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
              onClick: (e) => {
                e.stopPropagation();
                onDownload(invoice.id);
              },
              "aria-label": `Download PDF for invoice ${invoice.invoiceNumber}`,
              "data-ocid": `download-invoice-pdf-${invoice.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 })
            }
          )
        ] }) })
      ]
    }
  );
}
function InvoiceHistoryPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = reactExports.useState("");
  const { data: allInvoices, isLoading: isLoadingAll } = useListInvoices();
  const { data: searchResults, isLoading: isSearching } = useSearchInvoices(
    searchTerm.trim()
  );
  const { data: sales = [] } = useListSales();
  const isSearchMode = searchTerm.trim().length > 0;
  const invoices = isSearchMode ? searchResults ?? [] : allInvoices ?? [];
  const isLoading = isSearchMode ? isSearching : isLoadingAll;
  function handleView(id) {
    navigate({ to: "/invoices/$id", params: { id: id.toString() } });
  }
  function handleDownload(id) {
    window.location.href = `/invoices/${id.toString()}?autoDownload=true`;
    ue.info("Opening invoice for download…");
  }
  function handleDownloadCSV() {
    exportCustomersToCSV(sales, allInvoices ?? []);
    ue.success("Customer data exported to CSV.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Invoice History" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
        (allInvoices == null ? void 0 : allInvoices.length) ?? 0,
        " invoice",
        ((allInvoices == null ? void 0 : allInvoices.length) ?? 0) !== 1 ? "s" : "",
        " total"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative w-full sm:max-w-sm sm:flex-1",
          "data-ocid": "invoice-search",
          children: [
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
                placeholder: "Search by customer, phone, invoice no…",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                className: "pl-9 bg-card border-input",
                "data-ocid": "invoice-search-input"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "download-customers-csv-invoices",
          onClick: handleDownloadCSV,
          disabled: isLoadingAll || (allInvoices ?? []).length === 0,
          className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shrink-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 }),
            "Download CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-lg border border-border shadow-invoice overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground w-28", children: "Invoice No" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Customer Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground text-right", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-foreground", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingRows, {}) : invoices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 7, className: "p-0", children: isSearchMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-12 gap-2",
          "data-ocid": "invoices-no-results",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 24,
                className: "text-muted-foreground opacity-50"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
              'No invoices match "',
              searchTerm,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => setSearchTerm(""),
                className: "text-primary",
                children: "Clear search"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) }) }) : invoices.map((invoice) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        InvoiceRow,
        {
          invoice,
          onView: handleView,
          onDownload: handleDownload
        },
        invoice.id.toString()
      )) })
    ] }) })
  ] });
}
export {
  InvoiceHistoryPage as default
};
