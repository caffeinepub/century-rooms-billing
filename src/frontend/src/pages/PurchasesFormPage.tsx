import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreatePurchase,
  useEditPurchase,
  useListPurchases,
} from "@/hooks/usePurchases";
import type { CreatePurchaseRequest } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, Camera, CheckCircle, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function today() {
  return new Date().toISOString().split("T")[0];
}

export default function PurchasesFormPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { edit?: string };
  const editId = search?.edit ? BigInt(search.edit) : null;
  const isEditing = editId !== null;

  const { data: purchases = [], isLoading: listLoading } = useListPurchases();
  const createMutation = useCreatePurchase();
  const editMutation = useEditPurchase();

  const [supplierName, setSupplierName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today());
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [imagePreview, setImagePreview] = useState<string | undefined>(
    undefined,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Populate form when editing
  useEffect(() => {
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

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    try {
      const base64 = await toBase64(file);
      setImageUrl(base64);
      setImagePreview(base64);
    } catch {
      toast.error("Failed to read image");
    }
  }

  function removeImage() {
    setImageUrl(undefined);
    setImagePreview(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!supplierName.trim()) {
      toast.error("Supplier name is required");
      return;
    }
    const parsedAmount = Number.parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (!date) {
      toast.error("Date is required");
      return;
    }

    const req: CreatePurchaseRequest = {
      supplierName: supplierName.trim(),
      amount: parsedAmount,
      date,
      imageUrl: imageUrl ?? undefined,
    };

    setIsSubmitting(true);
    try {
      if (isEditing && editId !== null) {
        await editMutation.mutateAsync({ id: editId, req });
        toast.success("Purchase updated successfully");
      } else {
        await createMutation.mutateAsync(req);
        toast.success("Purchase added successfully");
      }
      navigate({ to: "/purchases" });
    } catch {
      toast.error(
        isEditing ? "Failed to update purchase" : "Failed to add purchase",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const pageTitle = isEditing ? "Edit Purchase" : "Add Purchase";
  const submitLabel = isEditing ? "Update Purchase" : "Add Purchase";

  return (
    <div className="max-w-xl mx-auto space-y-6" data-ocid="purchases-form-page">
      {/* Back + Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/purchases" })}
          data-ocid="back-btn"
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
      </div>

      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          {pageTitle}
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {isEditing
            ? "Update the purchase details below"
            : "Fill in the purchase details below"}
        </p>
      </div>

      {isEditing && listLoading && !initialized ? (
        <Card>
          <CardContent className="space-y-4 pt-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-border shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 rounded-t-lg">
              <CardTitle className="text-base font-semibold text-foreground">
                Purchase Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Supplier Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="supplierName" className="text-sm font-medium">
                    Supplier Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="supplierName"
                    placeholder="e.g. Star Wholesale Suppliers"
                    value={supplierName}
                    onChange={(e) => setSupplierName(e.target.value)}
                    required
                    data-ocid="supplier-name-input"
                  />
                </div>

                {/* Amount */}
                <div className="space-y-1.5">
                  <Label htmlFor="amount" className="text-sm font-medium">
                    Amount (₹) <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium text-sm">
                      ₹
                    </span>
                    <Input
                      id="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-7"
                      required
                      data-ocid="amount-input"
                    />
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <Label htmlFor="date" className="text-sm font-medium">
                    Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    data-ocid="date-input"
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">
                    Estimate Image{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </Label>

                  {imagePreview ? (
                    <div className="relative rounded-lg border border-border overflow-hidden bg-muted/20">
                      <img
                        src={imagePreview}
                        alt="Estimate preview"
                        className="w-full max-h-56 object-contain"
                        data-ocid="image-preview"
                      />
                      <div className="absolute top-2 right-2 flex gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                          className="h-7 px-2 text-xs"
                          data-ocid="change-image-btn"
                        >
                          Change
                        </Button>
                        <button
                          type="button"
                          onClick={removeImage}
                          className="w-7 h-7 rounded-md bg-destructive/90 text-destructive-foreground flex items-center justify-center hover:bg-destructive transition-colors"
                          data-ocid="remove-image-btn"
                          aria-label="Remove image"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2">
                        <span className="flex items-center gap-1 bg-card/90 text-foreground text-xs px-2 py-1 rounded-full border border-border">
                          <CheckCircle className="w-3 h-3 text-primary" />
                          Image attached
                        </span>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center gap-3 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                      data-ocid="upload-area"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Upload className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">
                          Upload estimate image
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Click to browse or use camera on mobile
                        </p>
                      </div>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full">
                          <Camera className="w-3 h-3" />
                          Camera
                        </span>
                        <span className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full">
                          <Upload className="w-3 h-3" />
                          Gallery
                        </span>
                      </div>
                    </button>
                  )}

                  {/* Hidden file input - supports both camera and gallery */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    data-ocid="image-file-input"
                  />
                  <p className="text-xs text-muted-foreground">
                    Supported formats: JPG, PNG, WebP. Max 5MB.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => navigate({ to: "/purchases" })}
                    data-ocid="cancel-btn"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-ocid="submit-purchase-btn"
                  >
                    {isSubmitting ? "Saving..." : submitLabel}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
