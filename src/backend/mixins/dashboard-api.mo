import Common "../types/common";
import DashboardTypes "../types/dashboard";
import SalesTypes "../types/sales";
import PurchaseTypes "../types/purchase";
import ExpenseTypes "../types/expense";
import AuthLib "../lib/auth";
import DashboardLib "../lib/dashboard";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  sessions : Map.Map<Text, Common.Session>,
  sales : List.List<SalesTypes.Sale>,
  purchases : List.List<PurchaseTypes.Purchase>,
  expenses : List.List<ExpenseTypes.Expense>,
) {

  public query func getDashboard(token : Text, filter : ?DashboardTypes.DateRangeFilter) : async DashboardTypes.DashboardTotals {
    ignore AuthLib.requireRole(sessions, token, #admin);
    DashboardLib.getTotals(sales, purchases, expenses, filter);
  };

  public query func getMonthlyBreakdown(token : Text) : async [DashboardTypes.MonthlyBreakdown] {
    ignore AuthLib.requireRole(sessions, token, #admin);
    DashboardLib.getMonthlyBreakdown(sales, purchases, expenses);
  };
};
