import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateExpense,
  useEditExpense,
  useListExpenses,
} from "@/hooks/useExpenses";
import { ExpenseCategory } from "@/types";
import type { ExpenseId } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, IndianRupee, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const CATEGORY_OPTIONS: { value: ExpenseCategory; label: string }[] = [
  { value: ExpenseCategory.food, label: "Food" },
  { value: ExpenseCategory.utilities, label: "Utilities" },
  { value: ExpenseCategory.maintenance, label: "Maintenance" },
  { value: ExpenseCategory.salaries, label: "Salaries" },
  { value: ExpenseCategory.other, label: "Other" },
];

function today() {
  return new Date().toISOString().split("T")[0];
}

export default function ExpensesFormPage() {
  const navigate = useNavigate();
  // Read ?edit=<id> from query string
  const search = useSearch({ strict: false }) as Record<
    string,
    string | undefined
  >;
  const editId: ExpenseId | undefined =
    search.edit !== undefined ? BigInt(search.edit) : undefined;
  const isEdit = editId !== undefined;

  const { data: expenses = [] } = useListExpenses();
  const createExpense = useCreateExpense();
  const editExpense = useEditExpense();

  const [category, setCategory] = useState<ExpenseCategory>(
    ExpenseCategory.other,
  );
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(today());
  const [amountError, setAmountError] = useState("");

  // Pre-fill form when editing
  useEffect(() => {
    if (!isEdit) return;
    const existing = expenses.find((e) => e.id === editId);
    if (!existing) return;
    setCategory(existing.category);
    setAmount(String(existing.amount));
    setNotes(existing.notes);
    setDate(existing.date);
  }, [isEdit, editId, expenses]);

  function validateAmount(val: string): boolean {
    const n = Number.parseFloat(val);
    if (!val || Number.isNaN(n) || n <= 0) {
      setAmountError("Please enter a valid amount greater than 0.");
      return false;
    }
    setAmountError("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateAmount(amount)) return;

    const req = {
      category,
      amount: Number.parseFloat(amount),
      notes,
      date,
    };

    if (isEdit && editId !== undefined) {
      editExpense.mutate(
        { id: editId, req },
        {
          onSuccess: () => {
            toast.success("Expense updated successfully");
            navigate({ to: "/expenses" });
          },
          onError: () =>
            toast.error("Failed to update expense. Please try again."),
        },
      );
    } else {
      createExpense.mutate(req, {
        onSuccess: () => {
          toast.success("Expense added successfully");
          navigate({ to: "/expenses" });
        },
        onError: () => toast.error("Failed to add expense. Please try again."),
      });
    }
  }

  const isPending = createExpense.isPending || editExpense.isPending;

  return (
    <div className="max-w-lg mx-auto space-y-6" data-ocid="expense-form-page">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/expenses" })}
          aria-label="Back to expenses"
          className="shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {isEdit ? "Edit Expense" : "Add Expense"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEdit
              ? "Update the expense details below."
              : "Record a new business expense."}
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-invoice">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Category */}
          <div className="space-y-1.5">
            <Label htmlFor="category">Category</Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as ExpenseCategory)}
            >
              <SelectTrigger id="category" data-ocid="expense-category-select">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="amount">Amount (₹)</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() => validateAmount(amount)}
                className={`pl-9 font-mono ${amountError ? "border-destructive focus-visible:ring-destructive" : ""}`}
                data-ocid="expense-amount-input"
              />
            </div>
            {amountError && (
              <p className="text-xs text-destructive" role="alert">
                {amountError}
              </p>
            )}
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={today()}
              data-ocid="expense-date-input"
            />
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label htmlFor="notes">
              Notes{" "}
              <span className="text-muted-foreground font-normal text-xs">
                (optional)
              </span>
            </Label>
            <Textarea
              id="notes"
              placeholder="Add any relevant details about this expense…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="resize-none"
              data-ocid="expense-notes-input"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1"
              data-ocid="expense-submit-btn"
            >
              <Save className="w-4 h-4 mr-2" />
              {isPending
                ? isEdit
                  ? "Saving…"
                  : "Adding…"
                : isEdit
                  ? "Save Changes"
                  : "Add Expense"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/expenses" })}
              disabled={isPending}
              data-ocid="expense-cancel-btn"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
