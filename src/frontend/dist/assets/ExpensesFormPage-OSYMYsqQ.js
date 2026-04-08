import { c as createLucideIcon, j as jsxRuntimeExports, l as cn, a as useNavigate, o as useSearch, r as reactExports, E as ExpenseCategory, b as Button } from "./index-TIVMaTL7.js";
import { I as Input } from "./input-BtHyLr-g.js";
import { L as Label } from "./label-C3JCkOZ-.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BqUmm5sW.js";
import { u as useListExpenses, b as useCreateExpense, c as useEditExpense } from "./useExpenses-Cp4cdixE.js";
import { u as ue } from "./index-FLF_CYvU.js";
import { A as ArrowLeft } from "./arrow-left-DMjJRHfj.js";
import { I as IndianRupee } from "./indian-rupee-ujfB24AV.js";
import "./index-CN7T9Jas.js";
import "./useMutation-CM5RyAkx.js";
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const CATEGORY_OPTIONS = [
  { value: ExpenseCategory.food, label: "Food" },
  { value: ExpenseCategory.utilities, label: "Utilities" },
  { value: ExpenseCategory.maintenance, label: "Maintenance" },
  { value: ExpenseCategory.salaries, label: "Salaries" },
  { value: ExpenseCategory.other, label: "Other" }
];
function today() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function ExpensesFormPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const editId = search.edit !== void 0 ? BigInt(search.edit) : void 0;
  const isEdit = editId !== void 0;
  const { data: expenses = [] } = useListExpenses();
  const createExpense = useCreateExpense();
  const editExpense = useEditExpense();
  const [category, setCategory] = reactExports.useState(
    ExpenseCategory.other
  );
  const [amount, setAmount] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [date, setDate] = reactExports.useState(today());
  const [amountError, setAmountError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!isEdit) return;
    const existing = expenses.find((e) => e.id === editId);
    if (!existing) return;
    setCategory(existing.category);
    setAmount(String(existing.amount));
    setNotes(existing.notes);
    setDate(existing.date);
  }, [isEdit, editId, expenses]);
  function validateAmount(val) {
    const n = Number.parseFloat(val);
    if (!val || Number.isNaN(n) || n <= 0) {
      setAmountError("Please enter a valid amount greater than 0.");
      return false;
    }
    setAmountError("");
    return true;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateAmount(amount)) return;
    const req = {
      category,
      amount: Number.parseFloat(amount),
      notes,
      date
    };
    if (isEdit && editId !== void 0) {
      editExpense.mutate(
        { id: editId, req },
        {
          onSuccess: () => {
            ue.success("Expense updated successfully");
            navigate({ to: "/expenses" });
          },
          onError: () => ue.error("Failed to update expense. Please try again.")
        }
      );
    } else {
      createExpense.mutate(req, {
        onSuccess: () => {
          ue.success("Expense added successfully");
          navigate({ to: "/expenses" });
        },
        onError: () => ue.error("Failed to add expense. Please try again.")
      });
    }
  }
  const isPending = createExpense.isPending || editExpense.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto space-y-6", "data-ocid": "expense-form-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/expenses" }),
          "aria-label": "Back to expenses",
          className: "shrink-0",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: isEdit ? "Edit Expense" : "Add Expense" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isEdit ? "Update the expense details below." : "Record a new business expense." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg p-6 shadow-invoice", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "category", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: category,
            onValueChange: (v) => setCategory(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "category", "data-ocid": "expense-category-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a category" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORY_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "amount", children: "Amount (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "amount",
              type: "number",
              min: "0.01",
              step: "0.01",
              placeholder: "0.00",
              value: amount,
              onChange: (e) => setAmount(e.target.value),
              onBlur: () => validateAmount(amount),
              className: `pl-9 font-mono ${amountError ? "border-destructive focus-visible:ring-destructive" : ""}`,
              "data-ocid": "expense-amount-input"
            }
          )
        ] }),
        amountError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: amountError })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "date", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "date",
            type: "date",
            value: date,
            onChange: (e) => setDate(e.target.value),
            max: today(),
            "data-ocid": "expense-date-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "notes", children: [
          "Notes",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: "(optional)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "notes",
            placeholder: "Add any relevant details about this expense…",
            value: notes,
            onChange: (e) => setNotes(e.target.value),
            rows: 3,
            className: "resize-none",
            "data-ocid": "expense-notes-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            disabled: isPending,
            className: "flex-1",
            "data-ocid": "expense-submit-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
              isPending ? isEdit ? "Saving…" : "Adding…" : isEdit ? "Save Changes" : "Add Expense"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => navigate({ to: "/expenses" }),
            disabled: isPending,
            "data-ocid": "expense-cancel-btn",
            children: "Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  ExpensesFormPage as default
};
