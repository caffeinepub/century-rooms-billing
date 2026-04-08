import { useNavigate } from "@tanstack/react-router";
import {
  CreditCard,
  Download,
  FileText,
  PlusCircle,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Skeleton } from "../components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { useAuth } from "../hooks/useAuth";
import { useListInvoices } from "../hooks/useInvoices";
import {
  useDeleteSale,
  useFinishSale,
  useGenerateInvoice,
  useListSales,
} from "../hooks/useSales";
import { PaymentMethod, SaleStatus } from "../types";
import type { Sale } from "../types";
import { exportCustomersToCSV } from "../utils/csvExport";
import { PAYMENT_MODE_OPTIONS, type PaymentModeValue } from "./SalesFormPage";

// Map frontend payment mode labels to backend PaymentMethod enum values
function toBackendPaymentMethod(mode: string): PaymentMethod {
  if (mode === "gpay" || mode === "upi") return PaymentMethod.gpay;
  return PaymentMethod.cash;
}

// Human-readable label for any payment mode value
function paymentModeLabel(mode: string): string {
  const found = PAYMENT_MODE_OPTIONS.find((o) => o.value === mode);
  return found ? found.label : mode.charAt(0).toUpperCase() + mode.slice(1);
}

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
}

function getSaleTotal(sale: Sale): number {
  return sale.items.reduce((sum, item) => sum + item.total, 0);
}

function StatusBadge({ status }: { status: SaleStatus }) {
  if (status === SaleStatus.completed) {
    return (
      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100">
        Completed
      </Badge>
    );
  }
  return (
    <Badge className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
      Pending
    </Badge>
  );
}

function PaymentModeBadge({ mode }: { mode: string }) {
  const isGpay = mode === "gpay" || mode === "upi";
  const isCard = mode === "card" || mode === "netbanking";
  const className = isGpay
    ? "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100"
    : isCard
      ? "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-100"
      : "bg-green-100 text-green-700 border-green-200 hover:bg-green-100";
  return (
    <Badge className={`text-xs font-semibold uppercase ${className}`}>
      {paymentModeLabel(mode)}
    </Badge>
  );
}

const SKELETON_CELLS = [
  "sl",
  "customer",
  "phone",
  "room",
  "total",
  "payment",
  "status",
  "actions",
];

function SaleRowSkeleton() {
  return (
    <TableRow>
      {SKELETON_CELLS.map((cell) => (
        <TableCell key={cell}>
          <Skeleton className="h-4 w-full" />
        </TableCell>
      ))}
    </TableRow>
  );
}

// Get stored payment mode for a sale id (set during sale creation)
function getStoredPaymentMode(saleId: bigint): string {
  return localStorage.getItem(`paymentMode_${saleId.toString()}`) ?? "cash";
}

export default function SalesPage() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState<string>("all");
  const [finishingId, setFinishingId] = useState<bigint | null>(null);

  // Finish sale modal state
  const [finishSaleTarget, setFinishSaleTarget] = useState<Sale | null>(null);
  const [finishPaymentMode, setFinishPaymentMode] =
    useState<PaymentModeValue>("cash");

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<Sale | null>(null);

  const { data: sales, isLoading, isError } = useListSales();
  const finishSale = useFinishSale();
  const generateInvoice = useGenerateInvoice();
  const deleteSale = useDeleteSale();
  const { data: invoices = [] } = useListInvoices();

  const filtered = (sales ?? []).filter((s) => {
    const q = search.toLowerCase();
    const matchesSearch =
      s.customerName.toLowerCase().includes(q) || s.phoneNumber.includes(q);
    if (!matchesSearch) return false;
    if (filterMode === "all") return true;
    const storedMode = getStoredPaymentMode(s.id);
    return storedMode === filterMode;
  });

  function openFinishModal(sale: Sale) {
    const stored = getStoredPaymentMode(sale.id) as PaymentModeValue;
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
        paymentMethod: backendMethod,
      });
      // Persist the chosen mode
      localStorage.setItem(
        `paymentMode_${sale.id.toString()}`,
        finishPaymentMode,
      );
      if (invoice) {
        toast.success("Sale completed! Redirecting to invoice…");
        navigate({
          to: "/invoices/$id",
          params: { id: invoice.id.toString() },
        });
      } else {
        toast.error("Invoice generation failed.");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to finish sale.",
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
      // Clean up stored payment mode
      localStorage.removeItem(`paymentMode_${sale.id.toString()}`);
      toast.success(`Sale for ${sale.customerName} deleted.`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete sale.",
      );
    }
  }

  function handleDownloadCSV() {
    exportCustomersToCSV(sales ?? [], invoices);
    toast.success("Customer data exported to CSV.");
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Sales
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage room bookings and generate invoices
          </p>
        </div>
        <Button
          data-ocid="new-sale-btn"
          onClick={() => navigate({ to: "/sales/new" })}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
        >
          <PlusCircle size={16} />
          New Sale
        </Button>
      </div>

      {/* Search + Filter + CSV download */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-wrap">
        <div className="relative max-w-sm w-full sm:w-auto sm:flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="sales-search"
            placeholder="Search by customer or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Payment mode filter */}
        <div className="flex items-center gap-2 shrink-0">
          <CreditCard size={15} className="text-muted-foreground" />
          <Select value={filterMode} onValueChange={setFilterMode}>
            <SelectTrigger
              data-ocid="filter-payment-mode"
              className="w-[160px]"
            >
              <SelectValue placeholder="Payment mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Payments</SelectItem>
              {PAYMENT_MODE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          data-ocid="download-customers-csv-sales"
          onClick={handleDownloadCSV}
          disabled={isLoading || (sales ?? []).length === 0}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shrink-0"
        >
          <Download size={15} />
          Download CSV
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-invoice">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="font-semibold text-foreground">#</TableHead>
              <TableHead className="font-semibold text-foreground">
                Customer
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Phone
              </TableHead>
              <TableHead className="font-semibold text-foreground hidden md:table-cell">
                Room Description
              </TableHead>
              <TableHead className="font-semibold text-foreground text-right hidden sm:table-cell">
                Total
              </TableHead>
              <TableHead className="font-semibold text-foreground hidden lg:table-cell">
                Payment
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Status
              </TableHead>
              <TableHead className="font-semibold text-foreground text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading &&
              ["sk1", "sk2", "sk3", "sk4"].map((k) => (
                <SaleRowSkeleton key={k} />
              ))}

            {!isLoading && isError && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-12 text-destructive"
                >
                  Failed to load sales. Please try again.
                </TableCell>
              </TableRow>
            )}

            {!isLoading && !isError && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-16">
                  <div
                    data-ocid="sales-empty-state"
                    className="flex flex-col items-center gap-3 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileText size={28} className="text-primary" />
                    </div>
                    <p className="text-lg font-semibold text-foreground">
                      {search || filterMode !== "all"
                        ? "No matching sales"
                        : "No sales yet"}
                    </p>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      {search || filterMode !== "all"
                        ? "Try a different search term or filter."
                        : "Create your first sale to get started."}
                    </p>
                    {!search && filterMode === "all" && (
                      <Button
                        onClick={() => navigate({ to: "/sales/new" })}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 mt-1"
                      >
                        <PlusCircle size={14} className="mr-1" />
                        New Sale
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )}

            {!isLoading &&
              !isError &&
              filtered.map((sale, idx) => {
                const storedMode = getStoredPaymentMode(sale.id);
                return (
                  <TableRow
                    key={sale.id.toString()}
                    data-ocid={`sale-row-${sale.id}`}
                    className={idx % 2 === 0 ? "bg-background" : "bg-muted/20"}
                  >
                    <TableCell className="font-mono text-muted-foreground text-sm">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {sale.customerName}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {sale.phoneNumber}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground max-w-[200px]">
                      <span className="line-clamp-1">
                        {sale.items.map((i) => i.roomDescription).join(", ")}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-right font-medium text-foreground">
                      {formatCurrency(getSaleTotal(sale))}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <PaymentModeBadge mode={storedMode} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={sale.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {sale.status === SaleStatus.pending && (
                          <Button
                            size="sm"
                            data-ocid={`finish-sale-${sale.id}`}
                            onClick={() => openFinishModal(sale)}
                            disabled={finishingId === sale.id}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 h-8 text-xs px-3"
                          >
                            {finishingId === sale.id ? "…" : "Finish Sale"}
                          </Button>
                        )}
                        {sale.status === SaleStatus.completed && (
                          <Button
                            variant="outline"
                            size="sm"
                            data-ocid={`view-invoice-${sale.id}`}
                            onClick={() => {
                              const inv = invoices.find(
                                (i) => i.saleId === sale.id,
                              );
                              if (inv) {
                                navigate({
                                  to: "/invoices/$id",
                                  params: { id: inv.id.toString() },
                                });
                              } else {
                                navigate({ to: "/invoices" });
                              }
                            }}
                            className="h-8 text-xs px-3 gap-1 border-primary/40 text-primary hover:bg-primary/10"
                          >
                            <FileText size={12} />
                            Invoice
                          </Button>
                        )}
                        {isAdmin && (
                          <Button
                            variant="ghost"
                            size="sm"
                            data-ocid={`delete-sale-${sale.id}`}
                            onClick={() => setDeleteTarget(sale)}
                            disabled={deleteSale.isPending}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                            aria-label={`Delete sale for ${sale.customerName}`}
                          >
                            <Trash2 size={14} />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </div>

      {/* Finish Sale — Payment Mode Modal */}
      <Dialog
        open={!!finishSaleTarget}
        onOpenChange={(open) => {
          if (!open) setFinishSaleTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Confirm Payment Mode
            </DialogTitle>
            <DialogDescription>
              Select the payment method received from{" "}
              <span className="font-medium text-foreground">
                {finishSaleTarget?.customerName}
              </span>{" "}
              before generating the invoice.
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 space-y-2">
            <Label htmlFor="finish-payment-mode" className="font-medium">
              Payment Mode <span className="text-destructive">*</span>
            </Label>
            <Select
              value={finishPaymentMode}
              onValueChange={(v) => setFinishPaymentMode(v as PaymentModeValue)}
            >
              <SelectTrigger
                id="finish-payment-mode"
                data-ocid="finish-payment-mode-select"
                className="w-full"
              >
                <SelectValue placeholder="Select payment mode" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_MODE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setFinishSaleTarget(null)}
              data-ocid="finish-modal-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmFinish}
              data-ocid="finish-modal-confirm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Finish &amp; Generate Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Sale Confirmation Modal */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              <Trash2 size={18} className="text-destructive" />
              Delete Sale
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the sale for{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.customerName}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="delete-modal-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              data-ocid="delete-modal-confirm"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <Trash2 size={14} className="mr-1.5" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
