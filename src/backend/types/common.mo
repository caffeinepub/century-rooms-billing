module {
  public type Timestamp = Int; // nanoseconds from Time.now()
  public type SaleId = Nat;
  public type InvoiceId = Nat;
  public type PurchaseId = Nat;
  public type ExpenseId = Nat;

  public type Role = { #admin; #employee };

  public type Session = {
    token : Text;
    username : Text;
    role : Role;
    createdAt : Timestamp;
  };

  public type AuthResult = {
    #ok : { token : Text; role : Role };
    #err : Text;
  };
};
