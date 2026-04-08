import Common "../types/common";
import SalesTypes "../types/sales";
import AuthLib "../lib/auth";
import SalesLib "../lib/sales";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  sessions : Map.Map<Text, Common.Session>,
  sales : List.List<SalesTypes.Sale>,
) {

  public func createSale(token : Text, req : SalesTypes.CreateSaleRequest) : async SalesTypes.Sale {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    SalesLib.createSale(sales, req);
  };

  public query func listSales(token : Text) : async [SalesTypes.Sale] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    SalesLib.listSales(sales);
  };

  public query func getSale(token : Text, id : Common.SaleId) : async ?SalesTypes.Sale {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    SalesLib.getSale(sales, id);
  };

  public func finishSale(token : Text, id : Common.SaleId) : async ?SalesTypes.Sale {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    SalesLib.completeSale(sales, id);
  };

  public func editSale(token : Text, id : Common.SaleId, req : SalesTypes.CreateSaleRequest) : async ?SalesTypes.Sale {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    SalesLib.editSale(sales, id, req);
  };

  public func deleteSale(token : Text, id : Common.SaleId) : async Bool {
    ignore AuthLib.requireRole(sessions, token, #admin);
    SalesLib.deleteSale(sales, id);
  };
};
