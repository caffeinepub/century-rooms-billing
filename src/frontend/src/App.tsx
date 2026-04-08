import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";
import { Layout } from "./components/Layout";
import { Skeleton } from "./components/ui/skeleton";
import { AuthContext } from "./context/AuthContext";
import { useAuth, useAuthProvider } from "./hooks/useAuth";
import { Role } from "./types";

// Lazy page imports with fallback
function lazyPage(path: string, title: string) {
  return lazy(() =>
    import(path).catch(() => ({
      default: () => (
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-muted-foreground">This page is coming soon.</p>
          </div>
        </div>
      ),
    })),
  );
}

const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazyPage("./pages/DashboardPage", "Dashboard");
const SalesPage = lazyPage("./pages/SalesPage", "Sales");
const NewSalePage = lazyPage("./pages/SalesFormPage", "New Sale");
const PurchasesPage = lazyPage("./pages/PurchasesPage", "Purchases");
const NewPurchasePage = lazyPage("./pages/PurchasesFormPage", "New Purchase");
const ExpensesPage = lazyPage("./pages/ExpensesPage", "Expenses");
const NewExpensePage = lazyPage("./pages/ExpensesFormPage", "New Expense");
const InvoicesPage = lazyPage("./pages/InvoiceHistoryPage", "Invoice History");
const InvoiceDetailPage = lazyPage("./pages/InvoicePage", "Invoice");
const ProfitLossPage = lazyPage("./pages/ProfitLossPage", "Profit & Loss");

const PageLoader = () => (
  <div className="space-y-4 p-6">
    <Skeleton className="h-8 w-48" />
    <Skeleton className="h-32 w-full" />
    <Skeleton className="h-32 w-full" />
  </div>
);

function S({ Component }: { Component: React.ComponentType }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// Auth guard component
function RequireAuth({ adminOnly = false }: { adminOnly?: boolean }) {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate({ to: "/login" });
    } else if (adminOnly && !isAdmin) {
      navigate({ to: "/sales" });
    }
  }, [user, isAdmin, adminOnly, navigate]);

  if (!user) return null;
  if (adminOnly && !isAdmin) return null;

  return <Outlet />;
}

// Root provides AuthContext
function Root() {
  const authValue = useAuthProvider();
  return (
    <AuthContext.Provider value={authValue}>
      <Outlet />
    </AuthContext.Provider>
  );
}

// Route definitions
const rootRoute = createRootRoute({ component: Root });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => {
    const { user } = useAuth();
    return user?.role === Role.admin ? (
      <Navigate to="/dashboard" />
    ) : user ? (
      <Navigate to="/sales" />
    ) : (
      <Navigate to="/login" />
    );
  },
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <S Component={LoginPage} />,
});

// Protected wrapper
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: () => <RequireAuth />,
});

// Layout wrapper
const layoutRoute = createRoute({
  getParentRoute: () => protectedRoute,
  id: "layout",
  component: Layout,
});

// Admin-only wrapper
const adminOnlyRoute = createRoute({
  getParentRoute: () => layoutRoute,
  id: "admin-only",
  component: () => <RequireAuth adminOnly />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => adminOnlyRoute,
  path: "/dashboard",
  component: () => <S Component={DashboardPage} />,
});

const profitLossRoute = createRoute({
  getParentRoute: () => adminOnlyRoute,
  path: "/profit-loss",
  component: () => <S Component={ProfitLossPage} />,
});

const salesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/sales",
  component: () => <S Component={SalesPage} />,
});

const newSaleRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/sales/new",
  component: () => <S Component={NewSalePage} />,
});

const purchasesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/purchases",
  component: () => <S Component={PurchasesPage} />,
});

const newPurchaseRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/purchases/new",
  component: () => <S Component={NewPurchasePage} />,
});

const expensesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/expenses",
  component: () => <S Component={ExpensesPage} />,
});

const newExpenseRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/expenses/new",
  component: () => <S Component={NewExpensePage} />,
});

const invoicesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/invoices",
  component: () => <S Component={InvoicesPage} />,
});

const invoiceDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/invoices/$id",
  component: () => <S Component={InvoiceDetailPage} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  protectedRoute.addChildren([
    layoutRoute.addChildren([
      adminOnlyRoute.addChildren([dashboardRoute, profitLossRoute]),
      salesRoute,
      newSaleRoute,
      purchasesRoute,
      newPurchaseRoute,
      expensesRoute,
      newExpenseRoute,
      invoicesRoute,
      invoiceDetailRoute,
    ]),
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
