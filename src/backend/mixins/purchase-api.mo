import Common "../types/common";
import PurchaseTypes "../types/purchase";
import AuthLib "../lib/auth";
import PurchaseLib "../lib/purchase";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  sessions : Map.Map<Text, Common.Session>,
  purchases : List.List<PurchaseTypes.Purchase>,
) {

  public func createPurchase(token : Text, req : PurchaseTypes.CreatePurchaseRequest) : async PurchaseTypes.Purchase {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    PurchaseLib.createPurchase(purchases, req);
  };

  public query func listPurchases(token : Text) : async [PurchaseTypes.Purchase] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    PurchaseLib.listPurchases(purchases);
  };

  public func editPurchase(token : Text, id : Common.PurchaseId, req : PurchaseTypes.CreatePurchaseRequest) : async ?PurchaseTypes.Purchase {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    PurchaseLib.editPurchase(purchases, id, req);
  };

  public func deletePurchase(token : Text, id : Common.PurchaseId) : async Bool {
    ignore AuthLib.requireRole(sessions, token, #admin);
    PurchaseLib.deletePurchase(purchases, id);
  };

  public query func searchPurchases(token : Text, searchTerm : Text) : async [PurchaseTypes.Purchase] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    PurchaseLib.searchPurchases(purchases, searchTerm);
  };
};
