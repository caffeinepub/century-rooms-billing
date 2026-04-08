import Common "../types/common";
import PurchaseTypes "../types/purchase";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func createPurchase(
    purchases : List.List<PurchaseTypes.Purchase>,
    req : PurchaseTypes.CreatePurchaseRequest,
  ) : PurchaseTypes.Purchase {
    let nextId = purchases.size() + 1;
    let purchase : PurchaseTypes.Purchase = {
      id = nextId;
      supplierName = req.supplierName;
      amount = req.amount;
      date = req.date;
      imageUrl = req.imageUrl;
      createdAt = Time.now();
    };
    purchases.add(purchase);
    purchase;
  };

  public func listPurchases(purchases : List.List<PurchaseTypes.Purchase>) : [PurchaseTypes.Purchase] {
    purchases.toArray();
  };

  public func editPurchase(
    purchases : List.List<PurchaseTypes.Purchase>,
    id : Common.PurchaseId,
    req : PurchaseTypes.CreatePurchaseRequest,
  ) : ?PurchaseTypes.Purchase {
    var found : ?PurchaseTypes.Purchase = null;
    purchases.mapInPlace(
      func(p) {
        if (p.id == id) {
          let updated = {
            p with
            supplierName = req.supplierName;
            amount = req.amount;
            date = req.date;
            imageUrl = req.imageUrl;
          };
          found := ?updated;
          updated;
        } else {
          p;
        };
      }
    );
    found;
  };

  public func deletePurchase(purchases : List.List<PurchaseTypes.Purchase>, id : Common.PurchaseId) : Bool {
    let sizeBefore = purchases.size();
    let filtered = purchases.filter(func(p) { p.id != id });
    purchases.clear();
    purchases.append(filtered);
    purchases.size() < sizeBefore;
  };

  public func searchPurchases(purchases : List.List<PurchaseTypes.Purchase>, searchTerm : Text) : [PurchaseTypes.Purchase] {
    let lower = searchTerm.toLower();
    purchases.filter(func(p) {
      p.supplierName.toLower().contains(#text lower)
    }).toArray();
  };
};
