import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useCreateSale } from "../hooks/useSales";

interface SaleFormValues {
  customerName: string;
  phoneNumber: string;
  roomDescription: string;
  price: string;
  quantity: string;
  paymentMode: string;
}

const EMPTY_FORM: SaleFormValues = {
  customerName: "",
  phoneNumber: "",
  roomDescription: "",
  price: "",
  quantity: "1",
  paymentMode: "cash",
};

export const PAYMENT_MODE_OPTIONS = [
  { value: "cash", label: "Cash" },
  { value: "gpay", label: "GPay" },
  { value: "upi", label: "UPI" },
  { value: "card", label: "Card" },
  { value: "netbanking", label: "Net Banking" },
  { value: "other", label: "Other" },
] as const;

export type PaymentModeValue = (typeof PAYMENT_MODE_OPTIONS)[number]["value"];

export default function SalesFormPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { editId?: string };
  const isEdit = !!search?.editId;

  const [form, setForm] = useState<SaleFormValues>(EMPTY_FORM);
  const [touched, setTouched] = useState<
    Partial<Record<keyof SaleFormValues, boolean>>
  >({});
  const createSale = useCreateSale();

  useEffect(() => {
    setForm(EMPTY_FORM);
    setTouched({});
  }, []);

  function handleChange(field: keyof SaleFormValues, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleBlur(field: keyof SaleFormValues) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  const errors = useMemo(() => {
    const e: Partial<Record<keyof SaleFormValues, string>> = {};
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

  const total = useMemo(() => {
    const p = Number.parseFloat(form.price) || 0;
    const q = Number.parseInt(form.quantity, 10) || 0;
    return p * q;
  }, [form.price, form.quantity]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({
      customerName: true,
      phoneNumber: true,
      roomDescription: true,
      price: true,
      quantity: true,
      paymentMode: true,
    });
    if (!isValid) return;

    try {
      const sale = await createSale.mutateAsync({
        customerName: form.customerName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        roomDescription: form.roomDescription.trim(),
        price: Number.parseFloat(form.price),
        quantity: BigInt(Number.parseInt(form.quantity, 10)),
      });
      // Persist selected payment mode for use at invoice generation time
      if (sale?.id != null) {
        localStorage.setItem(
          `paymentMode_${sale.id.toString()}`,
          form.paymentMode,
        );
      }
      toast.success("Sale created successfully!");
      navigate({ to: "/sales" });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create sale.",
      );
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
        onClick={() => navigate({ to: "/sales" })}
        data-ocid="back-to-sales"
      >
        <ArrowLeft size={16} />
        Back to Sales
      </Button>

      <Card className="border-border shadow-invoice">
        <CardHeader className="bg-primary rounded-t-lg">
          <CardTitle className="text-primary-foreground font-display text-xl">
            {isEdit ? "Edit Sale" : "New Sale"}
          </CardTitle>
          <CardDescription className="text-primary-foreground/70">
            {isEdit
              ? "Update sale details"
              : "Fill in the customer and room details below"}
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Customer Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="customerName"
                className="text-foreground font-medium"
              >
                Customer Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="customerName"
                data-ocid="input-customer-name"
                placeholder="e.g. Rahul Sharma"
                value={form.customerName}
                onChange={(e) => handleChange("customerName", e.target.value)}
                onBlur={() => handleBlur("customerName")}
                aria-invalid={touched.customerName && !!errors.customerName}
              />
              {touched.customerName && errors.customerName && (
                <p className="text-xs text-destructive">
                  {errors.customerName}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <Label
                htmlFor="phoneNumber"
                className="text-foreground font-medium"
              >
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phoneNumber"
                data-ocid="input-phone-number"
                type="tel"
                placeholder="e.g. 9876543210"
                value={form.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                onBlur={() => handleBlur("phoneNumber")}
                aria-invalid={touched.phoneNumber && !!errors.phoneNumber}
              />
              {touched.phoneNumber && errors.phoneNumber && (
                <p className="text-xs text-destructive">{errors.phoneNumber}</p>
              )}
            </div>

            {/* Room Description */}
            <div className="space-y-1.5">
              <Label
                htmlFor="roomDescription"
                className="text-foreground font-medium"
              >
                Room Description <span className="text-destructive">*</span>
              </Label>
              <Input
                id="roomDescription"
                data-ocid="input-room-description"
                placeholder="e.g. Deluxe AC Room – 2 Nights"
                value={form.roomDescription}
                onChange={(e) =>
                  handleChange("roomDescription", e.target.value)
                }
                onBlur={() => handleBlur("roomDescription")}
                aria-invalid={
                  touched.roomDescription && !!errors.roomDescription
                }
              />
              {touched.roomDescription && errors.roomDescription && (
                <p className="text-xs text-destructive">
                  {errors.roomDescription}
                </p>
              )}
            </div>

            {/* Price & Quantity row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="price" className="text-foreground font-medium">
                  Price (₹) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="price"
                  data-ocid="input-price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  onBlur={() => handleBlur("price")}
                  aria-invalid={touched.price && !!errors.price}
                />
                {touched.price && errors.price && (
                  <p className="text-xs text-destructive">{errors.price}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="quantity"
                  className="text-foreground font-medium"
                >
                  Quantity <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="quantity"
                  data-ocid="input-quantity"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="1"
                  value={form.quantity}
                  onChange={(e) => handleChange("quantity", e.target.value)}
                  onBlur={() => handleBlur("quantity")}
                  aria-invalid={touched.quantity && !!errors.quantity}
                />
                {touched.quantity && errors.quantity && (
                  <p className="text-xs text-destructive">{errors.quantity}</p>
                )}
              </div>
            </div>

            {/* Payment Mode */}
            <div className="space-y-1.5">
              <Label
                htmlFor="paymentMode"
                className="text-foreground font-medium"
              >
                Payment Mode <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.paymentMode}
                onValueChange={(v) => handleChange("paymentMode", v)}
              >
                <SelectTrigger
                  id="paymentMode"
                  data-ocid="select-payment-mode"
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

            {/* Auto-calculated total */}
            <div className="rounded-lg bg-muted/50 border border-border p-4 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Auto-calculated Total
              </span>
              <span
                data-ocid="calculated-total"
                className="text-xl font-display font-bold text-primary"
              >
                ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate({ to: "/sales" })}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                data-ocid="submit-sale-btn"
                disabled={createSale.isPending}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {createSale.isPending
                  ? "Saving…"
                  : isEdit
                    ? "Update Sale"
                    : "Create Sale"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
