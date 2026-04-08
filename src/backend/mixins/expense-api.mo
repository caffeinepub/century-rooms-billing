import Common "../types/common";
import ExpenseTypes "../types/expense";
import AuthLib "../lib/auth";
import ExpenseLib "../lib/expense";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  sessions : Map.Map<Text, Common.Session>,
  expenses : List.List<ExpenseTypes.Expense>,
) {

  public func createExpense(token : Text, req : ExpenseTypes.CreateExpenseRequest) : async ExpenseTypes.Expense {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    ExpenseLib.createExpense(expenses, req);
  };

  public query func listExpenses(token : Text) : async [ExpenseTypes.Expense] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    ExpenseLib.listExpenses(expenses);
  };

  public func editExpense(token : Text, id : Common.ExpenseId, req : ExpenseTypes.CreateExpenseRequest) : async ?ExpenseTypes.Expense {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    ExpenseLib.editExpense(expenses, id, req);
  };

  public func deleteExpense(token : Text, id : Common.ExpenseId) : async Bool {
    ignore AuthLib.requireRole(sessions, token, #admin);
    ExpenseLib.deleteExpense(expenses, id);
  };

  public query func searchExpenses(token : Text, searchTerm : Text) : async [ExpenseTypes.Expense] {
    switch (AuthLib.verifySession(sessions, token)) {
      case null { Runtime.trap("Unauthorized") };
      case (?_) {};
    };
    ExpenseLib.searchExpenses(expenses, searchTerm);
  };
};
