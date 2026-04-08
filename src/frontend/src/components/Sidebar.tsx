import { Link, useRouterState } from "@tanstack/react-router";
import {
  Building2,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Receipt,
  ShoppingCart,
  TrendingUp,
  X,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: <LayoutDashboard size={18} />,
    adminOnly: true,
  },
  { label: "Sales", to: "/sales", icon: <ShoppingCart size={18} /> },
  { label: "Purchases", to: "/purchases", icon: <Package size={18} /> },
  { label: "Expenses", to: "/expenses", icon: <Receipt size={18} /> },
  {
    label: "Profit & Loss",
    to: "/profit-loss",
    icon: <TrendingUp size={18} />,
    adminOnly: true,
  },
  { label: "Invoice History", to: "/invoices", icon: <FileText size={18} /> },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { user, isAdmin, logout } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const visibleItems = NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <aside className="w-64 h-full flex flex-col bg-primary text-primary-foreground shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Building2 size={22} className="text-primary-foreground/80" />
          <div>
            <div className="font-display font-bold text-base leading-tight">
              Century Rooms
            </div>
            <div className="text-[10px] text-primary-foreground/60 leading-tight">
              Billing System
            </div>
          </div>
        </div>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-sidebar-border md:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </Button>
        )}
      </div>

      {/* User info */}
      <div className="px-5 py-4 border-b border-sidebar-border">
        <div className="text-sm font-medium text-primary-foreground truncate">
          {user?.username}
        </div>
        <Badge
          variant="outline"
          className="mt-1 text-[10px] border-primary-foreground/30 text-primary-foreground/80 bg-primary-foreground/10"
        >
          {user?.role === Role.admin ? "👑 Admin" : "👤 Employee"}
        </Badge>
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
        data-ocid="sidebar-nav"
      >
        {visibleItems.map((item) => {
          const isActive =
            currentPath === item.to || currentPath.startsWith(`${item.to}/`);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth
                ${
                  isActive
                    ? "bg-primary-foreground text-primary shadow-sm"
                    : "text-primary-foreground/80 hover:bg-primary-foreground/15 hover:text-primary-foreground"
                }
              `}
              data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* Logout */}
      <div className="px-3 py-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/15 text-sm"
          onClick={handleLogout}
          data-ocid="logout-btn"
        >
          <LogOut size={18} />
          Logout
        </Button>
      </div>
    </aside>
  );
}
