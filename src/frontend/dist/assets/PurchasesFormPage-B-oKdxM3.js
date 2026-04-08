import { c as createLucideIcon, a as useNavigate, n as useSearch, r as reactExports, j as jsxRuntimeExports, b as Button, k as Skeleton, X } from "./index-DjqeBIie.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-C3yKw1Ev.js";
import { I as Input } from "./input-C1VvPzAS.js";
import { L as Label } from "./label-BCm65jz7.js";
import { c as useListPurchases, e as useCreatePurchase, f as useEditPurchase, m as motion } from "./proxy-C7fQ9DN3.js";
import { u as ue } from "./index-BqWaMMxy.js";
import { A as ArrowLeft } from "./arrow-left-BYWrDgKH.js";
import "./useMutation-CRJeKfpe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function today() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function PurchasesFormPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const editId = (search == null ? void 0 : search.edit) ? BigInt(search.edit) : null;
  const isEditing = editId !== null;
  const { data: purchases = [], isLoading: listLoading } = useListPurchases();
  const createMutation = useCreatePurchase();
  const editMutation = useEditPurchase();
  const [supplierName, setSupplierName] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [date, setDate] = reactExports.useState(today());
  const [imageUrl, setImageUrl] = reactExports.useState(void 0);
  const [imagePreview, setImagePreview] = reactExports.useState(
    void 0
  );
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [initialized, setInitialized] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (isEditing && !initialized && purchases.length > 0) {
      const purchase = purchases.find((p) => p.id === editId);
      if (purchase) {
        setSupplierName(purchase.supplierName);
        setAmount(String(purchase.amount));
        setDate(purchase.date);
        if (purchase.imageUrl) {
          setImageUrl(purchase.imageUrl);
          setImagePreview(purchase.imageUrl);
        }
        setInitialized(true);
      }
    } else if (!isEditing) {
      setInitialized(true);
    }
  }, [isEditing, editId, purchases, initialized]);
  async function handleImageChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Please select a valid image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      ue.error("Image must be under 5MB");
      return;
    }
    try {
      const base64 = await toBase64(file);
      setImageUrl(base64);
      setImagePreview(base64);
    } catch {
      ue.error("Failed to read image");
    }
  }
  function removeImage() {
    setImageUrl(void 0);
    setImagePreview(void 0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!supplierName.trim()) {
      ue.error("Supplier name is required");
      return;
    }
    const parsedAmount = Number.parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      ue.error("Please enter a valid amount");
      return;
    }
    if (!date) {
      ue.error("Date is required");
      return;
    }
    const req = {
      supplierName: supplierName.trim(),
      amount: parsedAmount,
      date,
      imageUrl: imageUrl ?? void 0
    };
    setIsSubmitting(true);
    try {
      if (isEditing && editId !== null) {
        await editMutation.mutateAsync({ id: editId, req });
        ue.success("Purchase updated successfully");
      } else {
        await createMutation.mutateAsync(req);
        ue.success("Purchase added successfully");
      }
      navigate({ to: "/purchases" });
    } catch {
      ue.error(
        isEditing ? "Failed to update purchase" : "Failed to add purchase"
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  const pageTitle = isEditing ? "Edit Purchase" : "Add Purchase";
  const submitLabel = isEditing ? "Update Purchase" : "Add Purchase";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto space-y-6", "data-ocid": "purchases-form-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick: () => navigate({ to: "/purchases" }),
        "data-ocid": "back-btn",
        className: "text-muted-foreground hover:text-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
          "Back"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: pageTitle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: isEditing ? "Update the purchase details below" : "Fill in the purchase details below" })
    ] }),
    isEditing && listLoading && !initialized ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4 pt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" })
    ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "border-b border-border bg-muted/30 rounded-t-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Purchase Details" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "supplierName", className: "text-sm font-medium", children: [
                "Supplier Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "supplierName",
                  placeholder: "e.g. Star Wholesale Suppliers",
                  value: supplierName,
                  onChange: (e) => setSupplierName(e.target.value),
                  required: true,
                  "data-ocid": "supplier-name-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "amount", className: "text-sm font-medium", children: [
                "Amount (₹) ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium text-sm", children: "₹" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "amount",
                    type: "number",
                    min: "0",
                    step: "0.01",
                    placeholder: "0.00",
                    value: amount,
                    onChange: (e) => setAmount(e.target.value),
                    className: "pl-7",
                    required: true,
                    "data-ocid": "amount-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "date", className: "text-sm font-medium", children: [
                "Date ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "date",
                  type: "date",
                  value: date,
                  onChange: (e) => setDate(e.target.value),
                  required: true,
                  "data-ocid": "date-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
                "Estimate Image",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
              ] }),
              imagePreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg border border-border overflow-hidden bg-muted/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: imagePreview,
                    alt: "Estimate preview",
                    className: "w-full max-h-56 object-contain",
                    "data-ocid": "image-preview"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "secondary",
                      size: "sm",
                      onClick: () => {
                        var _a;
                        return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                      },
                      className: "h-7 px-2 text-xs",
                      "data-ocid": "change-image-btn",
                      children: "Change"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: removeImage,
                      className: "w-7 h-7 rounded-md bg-destructive/90 text-destructive-foreground flex items-center justify-center hover:bg-destructive transition-colors",
                      "data-ocid": "remove-image-btn",
                      "aria-label": "Remove image",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 left-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 bg-card/90 text-foreground text-xs px-2 py-1 rounded-full border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-primary" }),
                  "Image attached"
                ] }) })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    var _a;
                    return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                  },
                  className: "w-full border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center gap-3 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer",
                  "data-ocid": "upload-area",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Upload estimate image" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Click to browse or use camera on mobile" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-xs text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 bg-muted px-2 py-1 rounded-full", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3" }),
                        "Camera"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 bg-muted px-2 py-1 rounded-full", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3 h-3" }),
                        "Gallery"
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: "image/*",
                  onChange: handleImageChange,
                  className: "hidden",
                  "data-ocid": "image-file-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Supported formats: JPG, PNG, WebP. Max 5MB." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: () => navigate({ to: "/purchases" }),
                  "data-ocid": "cancel-btn",
                  disabled: isSubmitting,
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "flex-1",
                  disabled: isSubmitting,
                  "data-ocid": "submit-purchase-btn",
                  children: isSubmitting ? "Saving..." : submitLabel
                }
              )
            ] })
          ] }) })
        ] })
      }
    )
  ] });
}
export {
  PurchasesFormPage as default
};
