import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeletePurchase, useListPurchases } from "@/hooks/usePurchases";
import type { Purchase, PurchaseId } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Image,
  Pencil,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function formatAmount(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

const SKEL_KEYS = ["sk1", "sk2", "sk3", "sk4"];

function PurchaseRowSkeleton() {
  return (
    <tr className="border-b border-border">
      {[1, 2, 3, 4, 5].map((i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  );
}

function EmptyState({ filtered }: { filtered: boolean }) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="purchases-empty-state"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <ShoppingCart className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">
        {filtered ? "No purchases found" : "No purchases yet"}
      </h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        {filtered
          ? "Try a different search term."
          : "Start tracking supplier purchases to manage your costs."}
      </p>
      {!filtered && (
        <Button
          onClick={() => navigate({ to: "/purchases/new" })}
          data-ocid="empty-add-purchase-btn"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Purchase
        </Button>
      )}
    </motion.div>
  );
}

export default function PurchasesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Purchase | null>(null);

  const { data: purchases = [], isLoading, isError } = useListPurchases();
  const deleteMutation = useDeletePurchase();

  const filtered = purchases.filter((p) =>
    p.supplierName.toLowerCase().includes(search.toLowerCase()),
  );

  async function handleDelete(id: PurchaseId) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Purchase deleted successfully");
    } catch {
      toast.error("Failed to delete purchase");
    } finally {
      setDeleteTarget(null);
    }
  }

  return (
    <div className="space-y-6" data-ocid="purchases-page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Purchases
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track supplier purchases and estimates
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/purchases/new" })}
          data-ocid="add-purchase-btn"
          className="shrink-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Purchase
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search by supplier name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
          data-ocid="purchases-search"
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm">
        {isError ? (
          <div className="p-8 text-center text-destructive text-sm">
            Failed to load purchases. Please refresh.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                    #
                  </th>
                  <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                    Supplier Name
                  </th>
                  <th className="px-4 py-3 text-right font-semibold whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                    Date
                  </th>
                  <th className="px-4 py-3 text-center font-semibold whitespace-nowrap">
                    Image
                  </th>
                  <th className="px-4 py-3 text-center font-semibold whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  SKEL_KEYS.map((k) => <PurchaseRowSkeleton key={k} />)
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState filtered={search.length > 0} />
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence initial={false}>
                    {filtered.map((purchase, index) => (
                      <motion.tr
                        key={String(purchase.id)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`border-b border-border transition-colors hover:bg-muted/40 ${
                          index % 2 === 0 ? "bg-card" : "bg-muted/20"
                        }`}
                        data-ocid="purchase-row"
                      >
                        <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground min-w-0">
                          <span className="truncate block max-w-[180px]">
                            {purchase.supplierName}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-foreground tabular-nums">
                          <Badge
                            variant="outline"
                            className="text-primary border-primary/30 bg-primary/5"
                          >
                            {formatAmount(purchase.amount)}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                          {formatDate(purchase.date)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {purchase.imageUrl ? (
                            <a
                              href={purchase.imageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block"
                              data-ocid="purchase-image-thumb"
                            >
                              <img
                                src={purchase.imageUrl}
                                alt="Estimate"
                                className="w-10 h-10 object-cover rounded-md border border-border mx-auto hover:opacity-80 transition-opacity"
                              />
                            </a>
                          ) : (
                            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center mx-auto">
                              <Image className="w-4 h-4 text-muted-foreground" />
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10"
                              onClick={() =>
                                navigate({
                                  to: "/purchases/new",
                                  search: { edit: String(purchase.id) },
                                })
                              }
                              data-ocid="edit-purchase-btn"
                              aria-label="Edit purchase"
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => setDeleteTarget(purchase)}
                              data-ocid="delete-purchase-btn"
                              aria-label="Delete purchase"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary row */}
      {!isLoading && filtered.length > 0 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground px-1">
          <span>
            Showing{" "}
            <strong className="text-foreground">{filtered.length}</strong> of{" "}
            <strong className="text-foreground">{purchases.length}</strong>{" "}
            purchases
          </span>
          <span>
            Total:{" "}
            <strong className="text-foreground">
              {formatAmount(filtered.reduce((s, p) => s + p.amount, 0))}
            </strong>
          </span>
        </div>
      )}

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="delete-confirm-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Purchase?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the purchase from{" "}
              <strong>{deleteTarget?.supplierName}</strong> for{" "}
              {deleteTarget && formatAmount(deleteTarget.amount)}? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel-btn">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && handleDelete(deleteTarget.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="delete-confirm-btn"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
