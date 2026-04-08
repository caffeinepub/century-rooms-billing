import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreateExpenseRequest {
    date: string;
    notes: string;
    category: ExpenseCategory;
    amount: number;
}
export type AuthResult = {
    __kind__: "ok";
    ok: {
        token: string;
        role: Role;
    };
} | {
    __kind__: "err";
    err: string;
};
export type Timestamp = bigint;
export interface Invoice {
    id: InvoiceId;
    customerName: string;
    status: string;
    paymentMethod: PaymentMethod;
    saleId: SaleId;
    taxPercent: number;
    date: string;
    createdAt: Timestamp;
    finalTotal: number;
    invoiceNumber: string;
    items: Array<SaleItem>;
    phoneNumber: string;
    taxAmount: number;
    subtotal: number;
}
export interface Sale {
    id: SaleId;
    customerName: string;
    status: SaleStatus;
    createdAt: Timestamp;
    items: Array<SaleItem>;
    phoneNumber: string;
}
export interface MonthlyBreakdown {
    month: string;
    salesTotal: number;
    profit: number;
    purchasesTotal: number;
    expensesTotal: number;
}
export interface Expense {
    id: ExpenseId;
    date: string;
    createdAt: Timestamp;
    notes: string;
    category: ExpenseCategory;
    amount: number;
}
export interface Session {
    token: string;
    username: string;
    createdAt: Timestamp;
    role: Role;
}
export interface DateRangeFilter {
    endDate: string;
    startDate: string;
}
export type ExpenseId = bigint;
export type PurchaseId = bigint;
export type InvoiceId = bigint;
export type SaleId = bigint;
export interface Purchase {
    id: PurchaseId;
    supplierName: string;
    date: string;
    createdAt: Timestamp;
    imageUrl?: string;
    amount: number;
}
export interface CreateSaleRequest {
    customerName: string;
    roomDescription: string;
    quantity: bigint;
    phoneNumber: string;
    price: number;
}
export interface CreatePurchaseRequest {
    supplierName: string;
    date: string;
    imageUrl?: string;
    amount: number;
}
export interface SaleItem {
    total: number;
    roomDescription: string;
    quantity: bigint;
    price: number;
}
export interface DashboardTotals {
    totalExpenses: number;
    totalSales: number;
    totalPurchases: number;
    netProfit: number;
}
export enum ExpenseCategory {
    other = "other",
    food = "food",
    utilities = "utilities",
    maintenance = "maintenance",
    salaries = "salaries"
}
export enum PaymentMethod {
    cash = "cash",
    gpay = "gpay"
}
export enum Role {
    admin = "admin",
    employee = "employee"
}
export enum SaleStatus {
    pending = "pending",
    completed = "completed"
}
export interface backendInterface {
    createExpense(token: string, req: CreateExpenseRequest): Promise<Expense>;
    createPurchase(token: string, req: CreatePurchaseRequest): Promise<Purchase>;
    createSale(token: string, req: CreateSaleRequest): Promise<Sale>;
    deleteExpense(token: string, id: ExpenseId): Promise<boolean>;
    deletePurchase(token: string, id: PurchaseId): Promise<boolean>;
    deleteSale(token: string, id: SaleId): Promise<boolean>;
    editExpense(token: string, id: ExpenseId, req: CreateExpenseRequest): Promise<Expense | null>;
    editPurchase(token: string, id: PurchaseId, req: CreatePurchaseRequest): Promise<Purchase | null>;
    editSale(token: string, id: SaleId, req: CreateSaleRequest): Promise<Sale | null>;
    finishSale(token: string, id: SaleId): Promise<Sale | null>;
    generateInvoice(token: string, saleId: SaleId, taxPercent: number, paymentMethod: PaymentMethod): Promise<Invoice | null>;
    getDashboard(token: string, filter: DateRangeFilter | null): Promise<DashboardTotals>;
    getInvoice(token: string, id: InvoiceId): Promise<Invoice | null>;
    getMonthlyBreakdown(token: string): Promise<Array<MonthlyBreakdown>>;
    getSale(token: string, id: SaleId): Promise<Sale | null>;
    listExpenses(token: string): Promise<Array<Expense>>;
    listInvoices(token: string): Promise<Array<Invoice>>;
    listPurchases(token: string): Promise<Array<Purchase>>;
    listSales(token: string): Promise<Array<Sale>>;
    login(username: string, password: string): Promise<AuthResult>;
    logout(token: string): Promise<boolean>;
    searchExpenses(token: string, searchTerm: string): Promise<Array<Expense>>;
    searchInvoices(token: string, searchTerm: string): Promise<Array<Invoice>>;
    searchPurchases(token: string, searchTerm: string): Promise<Array<Purchase>>;
    verifySession(token: string): Promise<Session | null>;
}
