import Common "../types/common";
import SalesTypes "../types/sales";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";

module {
  public func createSale(
    sales : List.List<SalesTypes.Sale>,
    req : SalesTypes.CreateSaleRequest,
  ) : SalesTypes.Sale {
    let nextId = sales.size() + 1;
    let qty : Float = req.quantity.toFloat();
    let total = req.price * qty;
    let item : SalesTypes.SaleItem = {
      roomDescription = req.roomDescription;
      price = req.price;
      quantity = req.quantity;
      total;
    };
    let sale : SalesTypes.Sale = {
      id = nextId;
      customerName = req.customerName;
      phoneNumber = req.phoneNumber;
      items = [item];
      status = #pending;
      createdAt = Time.now();
    };
    sales.add(sale);
    sale;
  };

  public func listSales(sales : List.List<SalesTypes.Sale>) : [SalesTypes.Sale] {
    sales.toArray();
  };

  public func getSale(sales : List.List<SalesTypes.Sale>, id : Common.SaleId) : ?SalesTypes.Sale {
    sales.find(func(s) { s.id == id });
  };

  public func completeSale(sales : List.List<SalesTypes.Sale>, id : Common.SaleId) : ?SalesTypes.Sale {
    var found : ?SalesTypes.Sale = null;
    sales.mapInPlace(
      func(sale) {
        if (sale.id == id) {
          let updated = { sale with status = #completed };
          found := ?updated;
          updated;
        } else {
          sale;
        };
      }
    );
    found;
  };

  public func editSale(
    sales : List.List<SalesTypes.Sale>,
    id : Common.SaleId,
    req : SalesTypes.CreateSaleRequest,
  ) : ?SalesTypes.Sale {
    var found : ?SalesTypes.Sale = null;
    sales.mapInPlace(
      func(sale) {
        if (sale.id == id) {
          let qty : Float = req.quantity.toFloat();
          let total = req.price * qty;
          let item : SalesTypes.SaleItem = {
            roomDescription = req.roomDescription;
            price = req.price;
            quantity = req.quantity;
            total;
          };
          let updated = {
            sale with
            customerName = req.customerName;
            phoneNumber = req.phoneNumber;
            items = [item];
          };
          found := ?updated;
          updated;
        } else {
          sale;
        };
      }
    );
    found;
  };

  public func deleteSale(sales : List.List<SalesTypes.Sale>, id : Common.SaleId) : Bool {
    let sizeBefore = sales.size();
    let filtered = sales.filter(func(s) { s.id != id });
    sales.clear();
    sales.append(filtered);
    sales.size() < sizeBefore;
  };
};
