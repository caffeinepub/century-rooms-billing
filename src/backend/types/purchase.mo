import Common "common";

module {
  public type Purchase = {
    id : Common.PurchaseId;
    supplierName : Text;
    amount : Float;
    date : Text;
    imageUrl : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreatePurchaseRequest = {
    supplierName : Text;
    amount : Float;
    date : Text;
    imageUrl : ?Text;
  };
};
