import Common "../types/common";
import InvoiceTypes "../types/invoice";
import SalesTypes "../types/sales";
import AuthLib "../lib/auth";
import SalesLib "../lib/sales";
import InvoiceLib "../lib/invoice";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  sessions : Map.Map<Text, Common.Session>,
  sales : List.List<SalesTypes.Sale>,
  invoices : List.List<InvoiceTypes.Invoice>,
) {

  public func generateInvoice(
    token : Text,
    saleId : Common.SaleId,
    taxPercent : Float,
    paymentMethod : InvoiceTypes.PaymentMethod,
  ) : async ?InvoiceTypes.Invoice {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    switch (SalesLib.getSale(sales, saleId)) {
      case null { null };
      case (?sale) {
        let invoice = InvoiceLib.generateInvoice(invoices, sale, taxPercent, paymentMethod);
        ?invoice;
      };
    };
  };

  public query func listInvoices(token : Text) : async [InvoiceTypes.Invoice] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    InvoiceLib.listInvoices(invoices);
  };

  public query func getInvoice(token : Text, id : Common.InvoiceId) : async ?InvoiceTypes.Invoice {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    InvoiceLib.getInvoice(invoices, id);
  };

  public query func searchInvoices(token : Text, searchTerm : Text) : async [InvoiceTypes.Invoice] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    InvoiceLib.searchInvoices(invoices, searchTerm);
  };
};
