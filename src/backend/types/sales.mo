import Common "common";

module {
  public type SaleStatus = { #pending; #completed };

  public type SaleItem = {
    roomDescription : Text;
    price : Float;
    quantity : Nat;
    total : Float;
  };

  public type Sale = {
    id : Common.SaleId;
    customerName : Text;
    phoneNumber : Text;
    items : [SaleItem];
    status : SaleStatus;
    createdAt : Common.Timestamp;
  };

  public type CreateSaleRequest = {
    customerName : Text;
    phoneNumber : Text;
    roomDescription : Text;
    price : Float;
    quantity : Nat;
  };
};
