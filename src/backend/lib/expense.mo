import Common "../types/common";
import ExpenseTypes "../types/expense";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  func categoryToText(cat : ExpenseTypes.ExpenseCategory) : Text {
    switch (cat) {
      case (#food) { "food" };
      case (#utilities) { "utilities" };
      case (#maintenance) { "maintenance" };
      case (#salaries) { "salaries" };
      case (#other) { "other" };
    };
  };

  public func createExpense(
    expenses : List.List<ExpenseTypes.Expense>,
    req : ExpenseTypes.CreateExpenseRequest,
  ) : ExpenseTypes.Expense {
    let nextId = expenses.size() + 1;
    let expense : ExpenseTypes.Expense = {
      id = nextId;
      category = req.category;
      amount = req.amount;
      notes = req.notes;
      date = req.date;
      createdAt = Time.now();
    };
    expenses.add(expense);
    expense;
  };

  public func listExpenses(expenses : List.List<ExpenseTypes.Expense>) : [ExpenseTypes.Expense] {
    expenses.toArray();
  };

  public func editExpense(
    expenses : List.List<ExpenseTypes.Expense>,
    id : Common.ExpenseId,
    req : ExpenseTypes.CreateExpenseRequest,
  ) : ?ExpenseTypes.Expense {
    var found : ?ExpenseTypes.Expense = null;
    expenses.mapInPlace(
      func(e) {
        if (e.id == id) {
          let updated = {
            e with
            category = req.category;
            amount = req.amount;
            notes = req.notes;
            date = req.date;
          };
          found := ?updated;
          updated;
        } else {
          e;
        };
      }
    );
    found;
  };

  public func deleteExpense(expenses : List.List<ExpenseTypes.Expense>, id : Common.ExpenseId) : Bool {
    let sizeBefore = expenses.size();
    let filtered = expenses.filter(func(e) { e.id != id });
    expenses.clear();
    expenses.append(filtered);
    expenses.size() < sizeBefore;
  };

  public func searchExpenses(expenses : List.List<ExpenseTypes.Expense>, searchTerm : Text) : [ExpenseTypes.Expense] {
    let lower = searchTerm.toLower();
    expenses.filter(func(e) {
      categoryToText(e.category).contains(#text lower) or e.notes.toLower().contains(#text lower)
    }).toArray();
  };
};
