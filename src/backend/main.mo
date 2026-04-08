import Common "types/common";
import SalesTypes "types/sales";
import InvoiceTypes "types/invoice";
import PurchaseTypes "types/purchase";
import ExpenseTypes "types/expense";

import AuthMixin "mixins/auth-api";
import SalesMixin "mixins/sales-api";
import InvoiceMixin "mixins/invoice-api";
import PurchaseMixin "mixins/purchase-api";
import ExpenseMixin "mixins/expense-api";
import DashboardMixin "mixins/dashboard-api";

import Map "mo:core/Map";
import List "mo:core/List";

actor {
  let sessions = Map.empty<Text, Common.Session>();

  let sales = List.empty<SalesTypes.Sale>();
  let invoices = List.empty<InvoiceTypes.Invoice>();
  let purchases = List.empty<PurchaseTypes.Purchase>();
  let expenses = List.empty<ExpenseTypes.Expense>();

  include AuthMixin(sessions);
  include SalesMixin(sessions, sales);
  include InvoiceMixin(sessions, sales, invoices);
  include PurchaseMixin(sessions, purchases);
  include ExpenseMixin(sessions, expenses);
  include DashboardMixin(sessions, sales, purchases, expenses);
};
