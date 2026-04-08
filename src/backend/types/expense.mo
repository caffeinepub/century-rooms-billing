import Common "common";

module {
  public type ExpenseCategory = { #food; #utilities; #maintenance; #salaries; #other };

  public type Expense = {
    id : Common.ExpenseId;
    category : ExpenseCategory;
    amount : Float;
    notes : Text;
    date : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateExpenseRequest = {
    category : ExpenseCategory;
    amount : Float;
    notes : Text;
    date : Text;
  };
};
