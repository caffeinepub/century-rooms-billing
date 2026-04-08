// Re-export backend types
export type {
  Sale,
  SaleItem,
  Invoice,
  Purchase,
  Expense,
  Session,
  DashboardTotals,
  MonthlyBreakdown,
  DateRangeFilter,
  CreateSaleRequest,
  CreatePurchaseRequest,
  CreateExpenseRequest,
  AuthResult,
  Timestamp,
  SaleId,
  InvoiceId,
  PurchaseId,
  ExpenseId,
} from "../backend";

export {
  Role,
  SaleStatus,
  PaymentMethod,
  ExpenseCategory,
} from "../backend";

// Auth types
export interface AuthUser {
  token: string;
  role: import("../backend").Role;
  username: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

// UI helper types
export type NavItem = {
  label: string;
  path: string;
  icon: string;
  adminOnly?: boolean;
};
