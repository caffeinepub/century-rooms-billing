import type { Invoice, Sale } from "../types";

interface CustomerSummary {
  customerName: string;
  phoneNumber: string;
  totalBookings: number;
  totalAmount: number;
  lastBookingDate: string;
  paymentStatus: string;
}

function nanosToDate(ns: bigint): Date {
  return new Date(Number(ns / 1_000_000n));
}

function formatDateYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function escapeCsvField(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportCustomersToCSV(sales: Sale[], invoices: Invoice[]): void {
  const customerMap = new Map<string, CustomerSummary>();

  // Seed from sales (count bookings, get last date)
  for (const sale of sales) {
    const key = sale.phoneNumber.trim() || sale.customerName.trim();
    const saleDate = nanosToDate(sale.createdAt);

    if (!customerMap.has(key)) {
      customerMap.set(key, {
        customerName: sale.customerName,
        phoneNumber: sale.phoneNumber,
        totalBookings: 0,
        totalAmount: 0,
        lastBookingDate: formatDateYMD(saleDate),
        paymentStatus: "Pending",
      });
    }

    const entry = customerMap.get(key)!;
    entry.totalBookings += 1;
    if (saleDate > new Date(entry.lastBookingDate)) {
      entry.lastBookingDate = formatDateYMD(saleDate);
    }
  }

  // Enrich from invoices (sum totals, update status)
  for (const invoice of invoices) {
    const key = invoice.phoneNumber.trim() || invoice.customerName.trim();
    const invDate = nanosToDate(invoice.createdAt);

    if (!customerMap.has(key)) {
      customerMap.set(key, {
        customerName: invoice.customerName,
        phoneNumber: invoice.phoneNumber,
        totalBookings: 1,
        totalAmount: 0,
        lastBookingDate: formatDateYMD(invDate),
        paymentStatus: "Completed",
      });
    }

    const entry = customerMap.get(key)!;
    entry.totalAmount += invoice.finalTotal;
    entry.paymentStatus = "Completed";

    if (invDate > new Date(entry.lastBookingDate)) {
      entry.lastBookingDate = formatDateYMD(invDate);
    }
  }

  // Sort by last booking date descending
  const rows = [...customerMap.values()].sort(
    (a, b) =>
      new Date(b.lastBookingDate).getTime() -
      new Date(a.lastBookingDate).getTime(),
  );

  const headers = [
    "Customer Name",
    "Phone Number",
    "Total Bookings",
    "Total Amount (₹)",
    "Last Booking Date",
    "Payment Status",
  ];

  const csvLines = [
    headers.join(","),
    ...rows.map((r) =>
      [
        escapeCsvField(r.customerName),
        escapeCsvField(r.phoneNumber),
        r.totalBookings.toString(),
        r.totalAmount.toFixed(2),
        r.lastBookingDate,
        escapeCsvField(r.paymentStatus),
      ].join(","),
    ),
  ];

  const csvContent = csvLines.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const today = formatDateYMD(new Date());
  const filename = `century-rooms-customers-${today}.csv`;

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
