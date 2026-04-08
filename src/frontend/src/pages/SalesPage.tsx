import { useNavigate } from "@tanstack/react-router";
import { Download, Edit2, FileText, PlusCircle, Search } from "lucide-react";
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
import { useListInvoices } from "../hooks/useInvoices";
import {
  useFinishSale,
  useGenerateInvoice,
  useListSales,
} from "../hooks/useSales";
import { PaymentMethod, SaleStatus } from "../types";
import type { Sale } from "../types";
import { exportCustomersToCSV } from "../utils/csvExport";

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

const SKELETON_CELLS = [
  "sl",
  "customer",
  "phone",
  "room",
  "total",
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

export default function SalesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [finishingId, setFinishingId] = useState<bigint | null>(null);

  const { data: sales, isLoading, isError } = useListSales();
  const finishSale = useFinishSale();
  const generateInvoice = useGenerateInvoice();
  const { data: invoices = [] } = useListInvoices();

  const filtered = (sales ?? []).filter((s) => {
    const q = search.toLowerCase();
    return (
      s.customerName.toLowerCase().includes(q) || s.phoneNumber.includes(q)
    );
  });

  async function handleFinishSale(sale: Sale) {
    setFinishingId(sale.id);
    try {
      await finishSale.mutateAsync(sale.id);
      const invoice = await generateInvoice.mutateAsync({
        saleId: sale.id,
        taxPercent: 0,
        paymentMethod: PaymentMethod.cash,
      });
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

      {/* Search + CSV download */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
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
                  colSpan={7}
                  className="text-center py-12 text-destructive"
                >
                  Failed to load sales. Please try again.
                </TableCell>
              </TableRow>
            )}

            {!isLoading && !isError && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-16">
                  <div
                    data-ocid="sales-empty-state"
                    className="flex flex-col items-center gap-3 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileText size={28} className="text-primary" />
                    </div>
                    <p className="text-lg font-semibold text-foreground">
                      {search ? "No matching sales" : "No sales yet"}
                    </p>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      {search
                        ? "Try a different search term."
                        : "Create your first sale to get started."}
                    </p>
                    {!search && (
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
              filtered.map((sale, idx) => (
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
                  <TableCell>
                    <StatusBadge status={sale.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {sale.status === SaleStatus.pending && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            data-ocid={`edit-sale-${sale.id}`}
                            onClick={() =>
                              navigate({
                                to: "/sales/new",
                                search: { editId: sale.id.toString() },
                              })
                            }
                            aria-label="Edit sale"
                            className="text-muted-foreground hover:text-foreground h-8 w-8"
                          >
                            <Edit2 size={14} />
                          </Button>
                          <Button
                            size="sm"
                            data-ocid={`finish-sale-${sale.id}`}
                            onClick={() => handleFinishSale(sale)}
                            disabled={finishingId === sale.id}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 h-8 text-xs px-3"
                          >
                            {finishingId === sale.id ? "…" : "Finish Sale"}
                          </Button>
                        </>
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
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
