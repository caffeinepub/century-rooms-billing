import Common "../types/common";
import DashboardTypes "../types/dashboard";
import SalesTypes "../types/sales";
import PurchaseTypes "../types/purchase";
import ExpenseTypes "../types/expense";
import List "mo:core/List";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";

module {
  func dateInRange(date : Text, filter : DashboardTypes.DateRangeFilter) : Bool {
    date >= filter.startDate and date <= filter.endDate;
  };

  func monthOf(date : Text) : Text {
    if (date.size() >= 7) {
      Text.fromIter(date.toIter().take(7));
    } else {
      date;
    };
  };

  func secsToMonth(secs : Int) : Text {
    let days = secs / 86400;
    let y400 = days / 146097;
    var rem = days % 146097;
    let y100 = rem / 36524;
    rem := rem % 36524;
    let y4 = rem / 1461;
    rem := rem % 1461;
    let y1 = rem / 365;
    let year = y400 * 400 + y100 * 100 + y4 * 4 + y1 + 1970;
    let isLeap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0);
    let daysInMonths : [Nat] = if (isLeap) {
      [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    } else {
      [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    };
    var month = 1;
    var dayRem = Int.abs(rem % 365);
    var i = 0;
    while (i < 12 and dayRem >= daysInMonths[i]) {
      dayRem -= daysInMonths[i];
      month += 1;
      i += 1;
    };
    let mm = if (month < 10) { "0" # month.toText() } else { month.toText() };
    year.toText() # "-" # mm;
  };

  type MonthEntry = {
    var salesTotal : Float;
    var purchasesTotal : Float;
    var expensesTotal : Float;
  };

  public func getTotals(
    sales : List.List<SalesTypes.Sale>,
    purchases : List.List<PurchaseTypes.Purchase>,
    expenses : List.List<ExpenseTypes.Expense>,
    filter : ?DashboardTypes.DateRangeFilter,
  ) : DashboardTypes.DashboardTotals {
    let totalSales = sales.filter(func(s) {
      s.status == #completed;
    }).foldLeft(
      0.0,
      func(acc : Float, s : SalesTypes.Sale) : Float {
        acc + s.items.foldLeft(0.0, func(a : Float, item : SalesTypes.SaleItem) : Float { a + item.total });
      },
    );

    let totalPurchases = purchases.filter(func(p) {
      switch (filter) {
        case null { true };
        case (?f) { dateInRange(p.date, f) };
      };
    }).foldLeft(0.0, func(acc : Float, p : PurchaseTypes.Purchase) : Float { acc + p.amount });

    let totalExpenses = expenses.filter(func(e) {
      switch (filter) {
        case null { true };
        case (?f) { dateInRange(e.date, f) };
      };
    }).foldLeft(0.0, func(acc : Float, e : ExpenseTypes.Expense) : Float { acc + e.amount });

    let netProfit = totalSales - totalPurchases - totalExpenses;
    { totalSales; totalPurchases; totalExpenses; netProfit };
  };

  public func getMonthlyBreakdown(
    sales : List.List<SalesTypes.Sale>,
    purchases : List.List<PurchaseTypes.Purchase>,
    expenses : List.List<ExpenseTypes.Expense>,
  ) : [DashboardTypes.MonthlyBreakdown] {
    let monthMap = Map.empty<Text, MonthEntry>();

    func getOrCreate(m : Text) : MonthEntry {
      switch (monthMap.get(m)) {
        case (?entry) { entry };
        case null {
          let entry : MonthEntry = { var salesTotal = 0.0; var purchasesTotal = 0.0; var expensesTotal = 0.0 };
          monthMap.add(m, entry);
          entry;
        };
      };
    };

    purchases.forEach(func(p) {
      let entry = getOrCreate(monthOf(p.date));
      entry.purchasesTotal += p.amount;
    });

    expenses.forEach(func(exp) {
      let entry = getOrCreate(monthOf(exp.date));
      entry.expensesTotal += exp.amount;
    });

    sales.forEach(func(sale) {
      if (sale.status == #completed) {
        let secs = sale.createdAt / 1_000_000_000;
        let m = secsToMonth(secs);
        let saleTotal = sale.items.foldLeft(0.0, func(a : Float, item : SalesTypes.SaleItem) : Float { a + item.total });
        let entry = getOrCreate(m);
        entry.salesTotal += saleTotal;
      };
    });

    let result = List.empty<DashboardTypes.MonthlyBreakdown>();
    monthMap.forEach(func(month, data) {
      result.add({
        month;
        salesTotal = data.salesTotal;
        purchasesTotal = data.purchasesTotal;
        expensesTotal = data.expensesTotal;
        profit = data.salesTotal - data.purchasesTotal - data.expensesTotal;
      });
    });
    result.toArray();
  };
};
