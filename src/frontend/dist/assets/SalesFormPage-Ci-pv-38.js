import { a as useNavigate, o as useSearch, r as reactExports, j as jsxRuntimeExports, b as Button } from "./index-DktRyS01.js";
import { u as ue } from "./index-DAedWzpR.js";
import { C as Card, a as CardHeader, b as CardTitle, d as CardDescription, c as CardContent } from "./card-DHpQQZyu.js";
import { I as Input } from "./input-B6QnWcqQ.js";
import { L as Label } from "./label-C1paeCit.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Ct7pNblF.js";
import { c as useCreateSale } from "./useSales-DU1TsKCo.js";
import { A as ArrowLeft } from "./arrow-left-DvIptNVW.js";
import "./index-BhGU1zbJ.js";
import "./useMutation-BRL09Y78.js";
const EMPTY_FORM = {
  customerName: "",
  phoneNumber: "",
  roomDescription: "",
  price: "",
  quantity: "1",
  paymentMode: "cash"
};
const PAYMENT_MODE_OPTIONS = [
  { value: "cash", label: "Cash" },
  { value: "gpay", label: "GPay" },
  { value: "upi", label: "UPI" },
  { value: "card", label: "Card" },
  { value: "netbanking", label: "Net Banking" },
  { value: "other", label: "Other" }
];
function SalesFormPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const isEdit = !!(search == null ? void 0 : search.editId);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [touched, setTouched] = reactExports.useState({});
  const createSale = useCreateSale();
  reactExports.useEffect(() => {
    setForm(EMPTY_FORM);
    setTouched({});
  }, []);
  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }
  const errors = reactExports.useMemo(() => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = "Customer name is required";
    if (!form.phoneNumber.trim()) e.phoneNumber = "Phone number is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phoneNumber))
      e.phoneNumber = "Enter a valid phone number";
    if (!form.roomDescription.trim())
      e.roomDescription = "Room description is required";
    const priceNum = Number.parseFloat(form.price);
    if (!form.price || Number.isNaN(priceNum) || priceNum <= 0)
      e.price = "Enter a valid price";
    const qtyNum = Number.parseInt(form.quantity, 10);
    if (!form.quantity || Number.isNaN(qtyNum) || qtyNum < 1)
      e.quantity = "Quantity must be at least 1";
    return e;
  }, [form]);
  const isValid = Object.keys(errors).length === 0;
  const total = reactExports.useMemo(() => {
    const p = Number.parseFloat(form.price) || 0;
    const q = Number.parseInt(form.quantity, 10) || 0;
    return p * q;
  }, [form.price, form.quantity]);
  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({
      customerName: true,
      phoneNumber: true,
      roomDescription: true,
      price: true,
      quantity: true,
      paymentMode: true
    });
    if (!isValid) return;
    try {
      const sale = await createSale.mutateAsync({
        customerName: form.customerName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        roomDescription: form.roomDescription.trim(),
        price: Number.parseFloat(form.price),
        quantity: BigInt(Number.parseInt(form.quantity, 10))
      });
      if ((sale == null ? void 0 : sale.id) != null) {
        localStorage.setItem(
          `paymentMode_${sale.id.toString()}`,
          form.paymentMode
        );
      }
      ue.success("Sale created successfully!");
      navigate({ to: "/sales" });
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to create sale."
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        className: "gap-2 text-muted-foreground hover:text-foreground -ml-2",
        onClick: () => navigate({ to: "/sales" }),
        "data-ocid": "back-to-sales",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
          "Back to Sales"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-invoice", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "bg-primary rounded-t-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-primary-foreground font-display text-xl", children: isEdit ? "Edit Sale" : "New Sale" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-primary-foreground/70", children: isEdit ? "Update sale details" : "Fill in the customer and room details below" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "customerName",
              className: "text-foreground font-medium",
              children: [
                "Customer Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "customerName",
              "data-ocid": "input-customer-name",
              placeholder: "e.g. Rahul Sharma",
              value: form.customerName,
              onChange: (e) => handleChange("customerName", e.target.value),
              onBlur: () => handleBlur("customerName"),
              "aria-invalid": touched.customerName && !!errors.customerName
            }
          ),
          touched.customerName && errors.customerName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.customerName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "phoneNumber",
              className: "text-foreground font-medium",
              children: [
                "Phone Number ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "phoneNumber",
              "data-ocid": "input-phone-number",
              type: "tel",
              placeholder: "e.g. 9876543210",
              value: form.phoneNumber,
              onChange: (e) => handleChange("phoneNumber", e.target.value),
              onBlur: () => handleBlur("phoneNumber"),
              "aria-invalid": touched.phoneNumber && !!errors.phoneNumber
            }
          ),
          touched.phoneNumber && errors.phoneNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.phoneNumber })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "roomDescription",
              className: "text-foreground font-medium",
              children: [
                "Room Description ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "roomDescription",
              "data-ocid": "input-room-description",
              placeholder: "e.g. Deluxe AC Room – 2 Nights",
              value: form.roomDescription,
              onChange: (e) => handleChange("roomDescription", e.target.value),
              onBlur: () => handleBlur("roomDescription"),
              "aria-invalid": touched.roomDescription && !!errors.roomDescription
            }
          ),
          touched.roomDescription && errors.roomDescription && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.roomDescription })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "price", className: "text-foreground font-medium", children: [
              "Price (₹) ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "price",
                "data-ocid": "input-price",
                type: "number",
                min: "0",
                step: "0.01",
                placeholder: "0.00",
                value: form.price,
                onChange: (e) => handleChange("price", e.target.value),
                onBlur: () => handleBlur("price"),
                "aria-invalid": touched.price && !!errors.price
              }
            ),
            touched.price && errors.price && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.price })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "quantity",
                className: "text-foreground font-medium",
                children: [
                  "Quantity ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "quantity",
                "data-ocid": "input-quantity",
                type: "number",
                min: "1",
                step: "1",
                placeholder: "1",
                value: form.quantity,
                onChange: (e) => handleChange("quantity", e.target.value),
                onBlur: () => handleBlur("quantity"),
                "aria-invalid": touched.quantity && !!errors.quantity
              }
            ),
            touched.quantity && errors.quantity && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.quantity })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "paymentMode",
              className: "text-foreground font-medium",
              children: [
                "Payment Mode ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.paymentMode,
              onValueChange: (v) => handleChange("paymentMode", v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "paymentMode",
                    "data-ocid": "select-payment-mode",
                    className: "w-full",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select payment mode" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PAYMENT_MODE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 border border-border p-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Auto-calculated Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              "data-ocid": "calculated-total",
              className: "text-xl font-display font-bold text-primary",
              children: [
                "₹",
                total.toLocaleString("en-IN", { minimumFractionDigits: 2 })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "flex-1",
              onClick: () => navigate({ to: "/sales" }),
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              "data-ocid": "submit-sale-btn",
              disabled: createSale.isPending,
              className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90",
              children: createSale.isPending ? "Saving…" : isEdit ? "Update Sale" : "Create Sale"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
export {
  PAYMENT_MODE_OPTIONS,
  SalesFormPage as default
};
