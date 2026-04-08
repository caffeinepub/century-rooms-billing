import { j as jsxRuntimeExports, l as cn } from "./index-TIVMaTL7.js";
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function nanosToDate(ns) {
  return new Date(Number(ns / 1000000n));
}
function formatDateYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function escapeCsvField(value) {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
function exportCustomersToCSV(sales, invoices) {
  const customerMap = /* @__PURE__ */ new Map();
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
        paymentStatus: "Pending"
      });
    }
    const entry = customerMap.get(key);
    entry.totalBookings += 1;
    if (saleDate > new Date(entry.lastBookingDate)) {
      entry.lastBookingDate = formatDateYMD(saleDate);
    }
  }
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
        paymentStatus: "Completed"
      });
    }
    const entry = customerMap.get(key);
    entry.totalAmount += invoice.finalTotal;
    entry.paymentStatus = "Completed";
    if (invDate > new Date(entry.lastBookingDate)) {
      entry.lastBookingDate = formatDateYMD(invDate);
    }
  }
  const rows = [...customerMap.values()].sort(
    (a, b) => new Date(b.lastBookingDate).getTime() - new Date(a.lastBookingDate).getTime()
  );
  const headers = [
    "Customer Name",
    "Phone Number",
    "Total Bookings",
    "Total Amount (₹)",
    "Last Booking Date",
    "Payment Status"
  ];
  const csvLines = [
    headers.join(","),
    ...rows.map(
      (r) => [
        escapeCsvField(r.customerName),
        escapeCsvField(r.phoneNumber),
        r.totalBookings.toString(),
        r.totalAmount.toFixed(2),
        r.lastBookingDate,
        escapeCsvField(r.paymentStatus)
      ].join(",")
    )
  ];
  const csvContent = csvLines.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const today = formatDateYMD(/* @__PURE__ */ new Date());
  const filename = `century-rooms-customers-${today}.csv`;
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
export {
  Table as T,
  TableHeader as a,
  TableRow as b,
  TableHead as c,
  TableBody as d,
  TableCell as e,
  exportCustomersToCSV as f
};
