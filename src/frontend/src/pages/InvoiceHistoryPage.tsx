import { useNavigate } from "@tanstack/react-router";
import { Download, Eye, FileText, Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { useListInvoices, useSearchInvoices } from "../hooks/useInvoices";
import { useListSales } from "../hooks/useSales";
import type { Invoice, PaymentMethod } from "../types";
import { exportCustomersToCSV } from "../utils/csvExport";

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

function formatInvoiceNumber(num: string) {
  const n = Number.parseInt(num, 10);
  return Number.isNaN(n) ? num : `#${String(n).padStart(4, "0")}`;
}

function PaymentBadge({ method }: { method: PaymentMethod | string }) {
  const isGpay = method === "gpay";
  return (
    <Badge
      className={`text-xs font-semibold px-2 py-0.5 ${
        isGpay
          ? "bg-blue-100 text-blue-700 border border-blue-200"
          : "bg-green-100 text-green-700 border border-green-200"
      }`}
    >
      {isGpay ? "GPay" : "Cash"}
    </Badge>
  );
}

const LOADING_ROW_KEYS = ["r0", "r1", "r2", "r3", "r4"];
const LOADING_CELL_KEYS = ["c0", "c1", "c2", "c3", "c4", "c5", "c6"];

function LoadingRows() {
  return LOADING_ROW_KEYS.map((rowKey) => (
    <TableRow key={rowKey}>
      {LOADING_CELL_KEYS.map((cellKey) => (
        <TableCell key={cellKey}>
          <Skeleton className="h-4 w-full" />
        </TableCell>
      ))}
    </TableRow>
  ));
}

function EmptyState() {
  const navigate = useNavigate();
  return (
    <div
      className="flex flex-col items-center justify-center py-16 gap-4"
      data-ocid="invoices-empty-state"
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "#80000018" }}
      >
        <FileText size={28} style={{ color: "#800000" }} />
      </div>
      <p className="text-foreground font-semibold text-lg">No invoices yet</p>
      <p className="text-muted-foreground text-sm text-center max-w-xs">
        Invoices are generated when you finish a sale. Go to Sales to create
        your first invoice.
      </p>
      <Button
        onClick={() => navigate({ to: "/sales" })}
        data-ocid="go-to-sales"
        className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth mt-2"
      >
        Go to Sales
      </Button>
    </div>
  );
}

function InvoiceRow({
  invoice,
  onView,
  onDownload,
}: {
  invoice: Invoice;
  onView: (id: bigint) => void;
  onDownload: (id: bigint) => void;
}) {
  return (
    <TableRow
      className="cursor-pointer hover:bg-muted/50 transition-smooth"
      onClick={() => onView(invoice.id)}
      data-ocid={`invoice-row-${invoice.id}`}
    >
      <TableCell className="font-mono font-semibold text-primary">
        {formatInvoiceNumber(invoice.invoiceNumber)}
      </TableCell>
      <TableCell className="font-medium text-foreground">
        {invoice.customerName}
      </TableCell>
      <TableCell className="text-muted-foreground text-sm">
        {invoice.phoneNumber}
      </TableCell>
      <TableCell className="text-right font-semibold text-foreground">
        ₹{invoice.finalTotal.toFixed(2)}
      </TableCell>
      <TableCell className="text-muted-foreground text-sm">
        {formatDate(invoice.date)}
      </TableCell>
      <TableCell>
        <PaymentBadge method={invoice.paymentMethod} />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-primary hover:text-primary/80 hover:bg-primary/10"
            onClick={(e) => {
              e.stopPropagation();
              onView(invoice.id);
            }}
            aria-label={`View invoice ${invoice.invoiceNumber}`}
            data-ocid={`view-invoice-${invoice.id}`}
          >
            <Eye size={15} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onDownload(invoice.id);
            }}
            aria-label={`Download PDF for invoice ${invoice.invoiceNumber}`}
            data-ocid={`download-invoice-pdf-${invoice.id}`}
          >
            <Download size={15} />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

export default function InvoiceHistoryPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const { data: allInvoices, isLoading: isLoadingAll } = useListInvoices();
  const { data: searchResults, isLoading: isSearching } = useSearchInvoices(
    searchTerm.trim(),
  );
  const { data: sales = [] } = useListSales();

  const isSearchMode = searchTerm.trim().length > 0;
  const invoices: Invoice[] = isSearchMode
    ? (searchResults ?? [])
    : (allInvoices ?? []);
  const isLoading = isSearchMode ? isSearching : isLoadingAll;

  function handleView(id: bigint) {
    navigate({ to: "/invoices/$id", params: { id: id.toString() } });
  }

  function handleDownload(id: bigint) {
    // Navigate to invoice page with autoDownload query param
    // Use href assignment to preserve the query string
    window.location.href = `/invoices/${id.toString()}?autoDownload=true`;
    toast.info("Opening invoice for download…");
  }

  function handleDownloadCSV() {
    exportCustomersToCSV(sales, allInvoices ?? []);
    toast.success("Customer data exported to CSV.");
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Invoice History
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {allInvoices?.length ?? 0} invoice
            {(allInvoices?.length ?? 0) !== 1 ? "s" : ""} total
          </p>
        </div>
      </div>

      {/* Search + CSV download */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div
          className="relative w-full sm:max-w-sm sm:flex-1"
          data-ocid="invoice-search"
        >
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search by customer, phone, invoice no…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-card border-input"
            data-ocid="invoice-search-input"
          />
        </div>
        <Button
          data-ocid="download-customers-csv-invoices"
          onClick={handleDownloadCSV}
          disabled={isLoadingAll || (allInvoices ?? []).length === 0}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shrink-0"
        >
          <Download size={15} />
          Download CSV
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-border shadow-invoice overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead className="font-semibold text-foreground w-28">
                Invoice No
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Customer Name
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Phone
              </TableHead>
              <TableHead className="font-semibold text-foreground text-right">
                Amount
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Date
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Payment
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <LoadingRows />
            ) : invoices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="p-0">
                  {isSearchMode ? (
                    <div
                      className="flex flex-col items-center justify-center py-12 gap-2"
                      data-ocid="invoices-no-results"
                    >
                      <Search
                        size={24}
                        className="text-muted-foreground opacity-50"
                      />
                      <p className="text-muted-foreground text-sm">
                        No invoices match &quot;{searchTerm}&quot;
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSearchTerm("")}
                        className="text-primary"
                      >
                        Clear search
                      </Button>
                    </div>
                  ) : (
                    <EmptyState />
                  )}
                </TableCell>
              </TableRow>
            ) : (
              invoices.map((invoice) => (
                <InvoiceRow
                  key={invoice.id.toString()}
                  invoice={invoice}
                  onView={handleView}
                  onDownload={handleDownload}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
