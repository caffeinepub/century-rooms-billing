import { o as useActor, u as useAuth, p as useQuery, s as createActor } from "./index-DjqeBIie.js";
function useDashboardTotals(filter) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["dashboard", "totals", filter],
    queryFn: async () => {
      if (!actor || !user)
        return {
          totalSales: 0,
          totalPurchases: 0,
          totalExpenses: 0,
          netProfit: 0
        };
      return actor.getDashboard(user.token, filter ?? null);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
function useMonthlyBreakdown() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["dashboard", "monthly"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getMonthlyBreakdown(user.token);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
export {
  useMonthlyBreakdown as a,
  useDashboardTotals as u
};
