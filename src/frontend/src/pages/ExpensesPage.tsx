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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeleteExpense, useListExpenses } from "@/hooks/useExpenses";
import { ExpenseCategory } from "@/types";
import type { Expense, ExpenseId } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Pencil, Plus, Receipt, Search, Trash2 } from "lucide-react";
import { useState } from "react";

const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.food]: "Food",
  [ExpenseCategory.utilities]: "Utilities",
  [ExpenseCategory.maintenance]: "Maintenance",
  [ExpenseCategory.salaries]: "Salaries",
  [ExpenseCategory.other]: "Other",
};

const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.food]: "bg-amber-100 text-amber-800 border-amber-200",
  [ExpenseCategory.utilities]: "bg-blue-100 text-blue-800 border-blue-200",
  [ExpenseCategory.maintenance]:
    "bg-orange-100 text-orange-800 border-orange-200",
  [ExpenseCategory.salaries]: "bg-purple-100 text-purple-800 border-purple-200",
  [ExpenseCategory.other]:
    "bg-secondary text-secondary-foreground border-border",
};

function CategoryBadge({ category }: { category: ExpenseCategory }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${CATEGORY_COLORS[category]}`}
    >
      {CATEGORY_LABELS[category]}
    </span>
  );
}

function SkeletonRow() {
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

export default function ExpensesPage() {
  const navigate = useNavigate();
  const { data: expenses = [], isLoading, isError } = useListExpenses();
  const deleteExpense = useDeleteExpense();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<ExpenseId | null>(null);

  const filtered = expenses.filter((e: Expense) => {
    const matchesSearch =
      search === "" ||
      CATEGORY_LABELS[e.category]
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      e.notes.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || e.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalAmount = filtered.reduce(
    (sum: number, e: Expense) => sum + e.amount,
    0,
  );

  function handleDelete() {
    if (deleteId === null) return;
    deleteExpense.mutate(deleteId, { onSettled: () => setDeleteId(null) });
  }

  return (
    <div className="space-y-6" data-ocid="expenses-page">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Expenses
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track and manage your business expenses
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/expenses/new" })}
          className="shrink-0"
          data-ocid="add-expense-btn"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by category or notes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="expense-search"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger
            className="w-full sm:w-48"
            data-ocid="expense-category-filter"
          >
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
              <SelectItem key={val} value={val}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table card */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {isLoading ? (
          <table className="w-full">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                {["Category", "Amount (₹)", "Date", "Notes", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {(["r1", "r2", "r3", "r4", "r5"] as const).map((k) => (
                <SkeletonRow key={k} />
              ))}
            </tbody>
          </table>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <Receipt className="w-6 h-6 text-destructive" />
            </div>
            <p className="text-foreground font-medium">
              Failed to load expenses
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Please refresh and try again.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 px-4 text-center"
            data-ocid="expenses-empty-state"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Receipt className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {search || categoryFilter !== "all"
                ? "No matching expenses"
                : "No expenses yet"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              {search || categoryFilter !== "all"
                ? "Try adjusting your search or filter."
                : "Start tracking your expenses by adding the first one."}
            </p>
            {!search && categoryFilter === "all" && (
              <Button
                size="sm"
                onClick={() => navigate({ to: "/expenses/new" })}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    {(
                      [
                        "Category",
                        "Amount (₹)",
                        "Date",
                        "Notes",
                        "Actions",
                      ] as const
                    ).map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((expense: Expense, idx: number) => (
                    <tr
                      key={String(expense.id)}
                      className={`transition-colors hover:bg-muted/30 ${idx % 2 === 0 ? "" : "bg-muted/10"}`}
                      data-ocid={`expense-row-${String(expense.id)}`}
                    >
                      <td className="px-4 py-3">
                        <CategoryBadge category={expense.category} />
                      </td>
                      <td className="px-4 py-3 font-mono text-right tabular-nums font-semibold text-foreground">
                        ₹
                        {expense.amount.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                        {expense.date}
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground max-w-xs">
                        <span className="line-clamp-2 break-words">
                          {expense.notes || (
                            <span className="text-muted-foreground italic">
                              —
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              navigate({
                                to: "/expenses/new",
                                search: { edit: String(expense.id) },
                              });
                            }}
                            aria-label="Edit expense"
                            data-ocid={`edit-expense-${String(expense.id)}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => setDeleteId(expense.id)}
                            aria-label="Delete expense"
                            data-ocid={`delete-expense-${String(expense.id)}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary footer */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-t border-border">
              <span className="text-sm text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "record" : "records"}
              </span>
              <span className="text-sm font-semibold text-foreground">
                Total:{" "}
                <span className="font-mono text-primary">
                  ₹
                  {totalAmount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </span>
            </div>
          </>
        )}
      </div>

      {/* Delete confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Expense</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the expense record. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="delete-confirm"
            >
              {deleteExpense.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
