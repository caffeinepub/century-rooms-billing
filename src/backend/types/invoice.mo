import Common "common";
import Sales "sales";

module {
  public type PaymentMethod = { #cash; #gpay };

  public type Invoice = {
    id : Common.InvoiceId;
    invoiceNumber : Text; // e.g. #0001
    saleId : Common.SaleId;
    customerName : Text;
    phoneNumber : Text;
    items : [Sales.SaleItem];
    subtotal : Float;
    taxPercent : Float;
    taxAmount : Float;
    finalTotal : Float;
    paymentMethod : PaymentMethod;
    date : Text;
    status : Text;
    createdAt : Common.Timestamp;
  };
};
