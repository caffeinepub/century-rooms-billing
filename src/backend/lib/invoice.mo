import Common "../types/common";
import InvoiceTypes "../types/invoice";
import SalesTypes "../types/sales";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Time "mo:core/Time";

module {
  public func formatInvoiceNumber(id : Nat) : Text {
    let s = id.toText();
    let len = s.size();
    let padded = if (len >= 4) {
      s;
    } else {
      var result = "";
      var i = 0;
      let pad = 4 - len;
      while (i < pad) {
        result := result # "0";
        i += 1;
      };
      result # s;
    };
    "#" # padded;
  };

  public func generateInvoice(
    invoices : List.List<InvoiceTypes.Invoice>,
    sale : SalesTypes.Sale,
    taxPercent : Float,
    paymentMethod : InvoiceTypes.PaymentMethod,
  ) : InvoiceTypes.Invoice {
    let nextId = invoices.size() + 1;
    let subtotal = sale.items.foldLeft(
      0.0,
      func(acc : Float, item : SalesTypes.SaleItem) : Float { acc + item.total },
    );
    let taxAmount = subtotal * taxPercent / 100.0;
    let finalTotal = subtotal + taxAmount;

    let now = Time.now();
    let nowSecs = now / 1_000_000_000;
    let date = dateFromSeconds(nowSecs);

    let invoice : InvoiceTypes.Invoice = {
      id = nextId;
      invoiceNumber = formatInvoiceNumber(nextId);
      saleId = sale.id;
      customerName = sale.customerName;
      phoneNumber = sale.phoneNumber;
      items = sale.items;
      subtotal;
      taxPercent;
      taxAmount;
      finalTotal;
      paymentMethod;
      date;
      status = "paid";
      createdAt = now;
    };
    invoices.add(invoice);
    invoice;
  };

  // Simple date formatter: seconds since epoch → "YYYY-MM-DD"
  func dateFromSeconds(secs : Int) : Text {
    let days = secs / 86400;
    let y400 = days / 146097;
    var rem = days % 146097;
    let y100 = rem / 36524;
    rem := rem % 36524;
    let y4 = rem / 1461;
    rem := rem % 1461;
    let y1 = rem / 365;
    rem := rem % 365;

    let year = y400 * 400 + y100 * 100 + y4 * 4 + y1 + 1970;
    let isLeap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0);
    let daysInMonths : [Nat] = if (isLeap) {
      [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    } else {
      [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    };
    var month = 1;
    var dayRem = Int.abs(rem);
    var i = 0;
    while (i < 12 and dayRem >= daysInMonths[i]) {
      dayRem -= daysInMonths[i];
      month += 1;
      i += 1;
    };
    let day = dayRem + 1;
    let mm = if (month < 10) { "0" # month.toText() } else { month.toText() };
    let dd = if (day < 10) { "0" # day.toText() } else { day.toText() };
    year.toText() # "-" # mm # "-" # dd;
  };

  public func listInvoices(invoices : List.List<InvoiceTypes.Invoice>) : [InvoiceTypes.Invoice] {
    invoices.toArray();
  };

  public func getInvoice(invoices : List.List<InvoiceTypes.Invoice>, id : Common.InvoiceId) : ?InvoiceTypes.Invoice {
    invoices.find(func(inv) { inv.id == id });
  };

  public func searchInvoices(invoices : List.List<InvoiceTypes.Invoice>, searchTerm : Text) : [InvoiceTypes.Invoice] {
    let lower = searchTerm.toLower();
    invoices.filter(func(inv) {
      inv.customerName.toLower().contains(#text lower) or inv.invoiceNumber.toLower().contains(#text lower)
    }).toArray();
  };
};
