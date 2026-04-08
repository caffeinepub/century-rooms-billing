module {
  public type DashboardTotals = {
    totalSales : Float;
    totalPurchases : Float;
    totalExpenses : Float;
    netProfit : Float;
  };

  public type MonthlyBreakdown = {
    month : Text; // "YYYY-MM"
    salesTotal : Float;
    purchasesTotal : Float;
    expensesTotal : Float;
    profit : Float;
  };

  public type DateRangeFilter = {
    startDate : Text;
    endDate : Text;
  };
};
