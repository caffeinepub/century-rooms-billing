import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  DashboardTotals,
  DateRangeFilter,
  MonthlyBreakdown,
} from "../types";
import { useAuth } from "./useAuth";

export function useDashboardTotals(filter?: DateRangeFilter | null) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<DashboardTotals>({
    queryKey: ["dashboard", "totals", filter],
    queryFn: async () => {
      if (!actor || !user)
        return {
          totalSales: 0,
          totalPurchases: 0,
          totalExpenses: 0,
          netProfit: 0,
        };
      return actor.getDashboard(user.token, filter ?? null);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useMonthlyBreakdown() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<MonthlyBreakdown[]>({
    queryKey: ["dashboard", "monthly"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getMonthlyBreakdown(user.token);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}
