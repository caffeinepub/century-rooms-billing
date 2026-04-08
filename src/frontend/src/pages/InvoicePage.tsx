import { useNavigate, useParams } from "@tanstack/react-router";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { ArrowLeft, Download, Loader2, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import { useGetInvoice } from "../hooks/useInvoices";
import type { Invoice, PaymentMethod } from "../types";

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatInvoiceNumber(num: string) {
  const n = Number.parseInt(num, 10);
  if (Number.isNaN(n)) return num;
  return `#${String(n).padStart(4, "0")}`;
}

function formatCurrency(amount: number) {
  return `₹${amount.toFixed(2)}`;
}

const PAYMENT_LABELS: Record<string, string> = {
  cash: "Cash",
  gpay: "GPay",
  upi: "UPI",
  card: "Card",
  netbanking: "Net Banking",
  other: "Other",
};

function getPaymentLabel(method: string): string {
  return (
    PAYMENT_LABELS[method] ?? method.charAt(0).toUpperCase() + method.slice(1)
  );
}

function PaymentBadge({ method }: { method: PaymentMethod | string }) {
  const isGpay = method === "gpay" || method === "upi";
  const isCard = method === "card" || method === "netbanking";
  const className = isGpay
    ? "bg-blue-100 text-blue-700 border border-blue-200"
    : isCard
      ? "bg-purple-100 text-purple-700 border border-purple-200"
      : "bg-green-100 text-green-700 border border-green-200";
  return (
    <Badge className={`text-xs font-semibold uppercase px-3 py-1 ${className}`}>
      {getPaymentLabel(method)}
    </Badge>
  );
}

function InvoiceDocument({ invoice }: { invoice: Invoice }) {
  const rows = invoice.items ?? [];

  return (
    <div
      className="bg-white w-full max-w-[794px] mx-auto shadow-invoice rounded-lg overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div
        className="flex items-start justify-between px-8 py-6 rounded-t-lg"
        style={{ backgroundColor: "#800000" }}
      >
        <div>
          <h1 className="text-white text-2xl font-bold tracking-wide uppercase">
            CENTURY ROOMS
          </h1>
          <p className="text-red-100 text-sm mt-0.5 italic">
            Where comfort meets convenience
          </p>
          <p className="text-red-200 text-xs mt-2">Ernakulam, SRM Road</p>
          <p className="text-red-200 text-xs">📞 79070 12515</p>
        </div>
        <div className="text-right">
          <p
            className="text-white text-3xl font-bold tracking-widest"
            style={{ letterSpacing: "0.15em" }}
          >
            INVOICE
          </p>
          <p className="text-red-100 text-sm mt-2">
            Date: {formatDate(invoice.date)}
          </p>
          <p className="text-red-100 text-sm mt-1 font-semibold">
            Invoice No: {formatInvoiceNumber(invoice.invoiceNumber)}
          </p>
        </div>
      </div>

      {/* Bill To */}
      <div className="px-8 py-5 border-b border-gray-100">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">
          Bill To
        </p>
        <p className="text-gray-800 font-semibold text-base">
          {invoice.customerName}
        </p>
        <p className="text-gray-500 text-sm mt-0.5">📞 {invoice.phoneNumber}</p>
      </div>

      {/* Items Table */}
      <div className="px-8 py-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr style={{ backgroundColor: "#800000" }}>
              <th className="text-white text-left py-2 px-3 rounded-tl font-semibold text-xs uppercase">
                SL
              </th>
              <th className="text-white text-left py-2 px-3 font-semibold text-xs uppercase">
                Room Description
              </th>
              <th className="text-white text-right py-2 px-3 font-semibold text-xs uppercase">
                Price
              </th>
              <th className="text-white text-right py-2 px-3 font-semibold text-xs uppercase">
                QTY
              </th>
              <th className="text-white text-right py-2 px-3 rounded-tr font-semibold text-xs uppercase">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, i) => (
              <tr
                key={`${item.roomDescription}-${i}`}
                style={{
                  backgroundColor: i % 2 === 0 ? "#ffffff" : "#fafafa",
                }}
              >
                <td className="py-2.5 px-3 text-gray-600">{i + 1}</td>
                <td className="py-2.5 px-3 text-gray-800">
                  {item.roomDescription}
                </td>
                <td className="py-2.5 px-3 text-right text-gray-700">
                  {formatCurrency(item.price)}
                </td>
                <td className="py-2.5 px-3 text-right text-gray-700">
                  {String(item.quantity)}
                </td>
                <td className="py-2.5 px-3 text-right font-medium text-gray-800">
                  {formatCurrency(item.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment + Totals */}
      <div className="px-8 pb-6 flex gap-6 items-start flex-wrap">
        {/* QR + Payment Method */}
        <div className="flex-1 min-w-[160px]">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">
            Payment
          </p>
          <div
            className="w-28 h-28 border-2 border-dashed border-gray-200 rounded flex items-center justify-center text-center mb-3"
            style={{ backgroundColor: "#f9f9f9" }}
          >
            <span className="text-gray-400 text-xs leading-tight px-2">
              QR Code
              <br />
              Placeholder
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Method:</span>
            <PaymentBadge method={invoice.paymentMethod} />
          </div>
        </div>

        {/* Totals */}
        <div className="flex-1 min-w-[180px] mt-6">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium">
                {formatCurrency(invoice.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax ({invoice.taxPercent}%)</span>
              <span className="font-medium">
                {formatCurrency(invoice.taxAmount)}
              </span>
            </div>
            <div
              className="flex justify-between text-white font-bold text-base mt-2 rounded px-3 py-2"
              style={{ backgroundColor: "#800000" }}
            >
              <span>Final Total</span>
              <span>{formatCurrency(invoice.finalTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-8 py-5 border-t border-gray-100 flex items-end justify-between"
        style={{ backgroundColor: "#fdf8f8" }}
      >
        <p className="text-xl font-bold italic" style={{ color: "#800000" }}>
          Thank You!
        </p>
        <div className="text-right">
          <div className="w-32 border-b border-gray-400 mb-1" />
          <p className="text-xs text-gray-400">Authorized Signature</p>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4 max-w-[794px] mx-auto">
      <Skeleton className="h-24 w-full rounded-t-lg" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export default function InvoicePage() {
  const { id } = useParams({ from: "/protected/layout/invoices/$id" });
  const navigate = useNavigate();
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [autoDownloadTriggered, setAutoDownloadTriggered] = useState(false);

  // Read search params to detect ?autoDownload=true
  const autoDownload =
    new URLSearchParams(window.location.search).get("autoDownload") === "true";

  const invoiceId = BigInt(id);
  const { data: invoice, isLoading, error } = useGetInvoice(invoiceId);

  const handleDownloadPDF = useCallback(async () => {
    if (!invoiceRef.current || !invoice) return;
    setIsPrinting(true);
    try {
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(
        `Invoice-${formatInvoiceNumber(invoice.invoiceNumber).replace("#", "")}.pdf`,
      );
    } finally {
      setIsPrinting(false);
    }
  }, [invoice]);

  // Auto-trigger download when ?autoDownload=true and invoice is loaded
  useEffect(() => {
    if (!autoDownload || !invoice || autoDownloadTriggered) return;
    const timer = setTimeout(() => {
      setAutoDownloadTriggered(true);
    }, 800);
    return () => clearTimeout(timer);
  }, [autoDownload, invoice, autoDownloadTriggered]);

  // Trigger download once autoDownloadTriggered flips to true
  useEffect(() => {
    if (autoDownloadTriggered && !isPrinting) {
      handleDownloadPDF();
    }
  }, [autoDownloadTriggered, isPrinting, handleDownloadPDF]);

  function handleWhatsApp() {
    if (!invoice) return;
    const msg = encodeURIComponent(
      `Hello ${invoice.customerName}, your invoice amount is ₹${invoice.finalTotal.toFixed(2)} (Invoice ${formatInvoiceNumber(invoice.invoiceNumber)})`,
    );
    window.open(`https://wa.me/${invoice.phoneNumber}?text=${msg}`, "_blank");
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-40" />
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-4">
        <p className="text-muted-foreground text-lg">Invoice not found.</p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/invoices" })}
          data-ocid="back-to-invoices"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Invoices
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div
        className="flex flex-wrap gap-3 items-center"
        data-ocid="invoice-actions"
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate({ to: "/invoices" })}
          data-ocid="back-to-invoices-btn"
          className="transition-smooth"
        >
          <ArrowLeft size={15} className="mr-1.5" />
          Back to Invoices
        </Button>

        <Button
          size="sm"
          onClick={handleDownloadPDF}
          disabled={isPrinting}
          data-ocid="download-pdf"
          className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
        >
          {isPrinting ? (
            <Loader2 size={15} className="mr-1.5 animate-spin" />
          ) : (
            <Download size={15} className="mr-1.5" />
          )}
          {isPrinting ? "Generating PDF…" : "Download PDF"}
        </Button>

        <Button
          size="sm"
          onClick={handleWhatsApp}
          data-ocid="share-whatsapp"
          className="bg-green-600 hover:bg-green-700 text-white transition-smooth"
        >
          <Share2 size={15} className="mr-1.5" />
          Share via WhatsApp
        </Button>
      </div>

      {/* Invoice Document */}
      <div ref={invoiceRef} data-ocid="invoice-document">
        <InvoiceDocument invoice={invoice} />
      </div>
    </div>
  );
}
