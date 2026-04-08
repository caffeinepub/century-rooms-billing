import { p as useActor, u as useAuth, q as useQuery, s as useQueryClient, t as createActor } from "./index-DktRyS01.js";
import { u as useMutation } from "./useMutation-BRL09Y78.js";
function useListExpenses() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["expenses"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listExpenses(user.token);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
function useCreateExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.createExpense(user.token, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] })
  });
}
function useEditExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, req }) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.editExpense(user.token, id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] })
  });
}
function useDeleteExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.deleteExpense(user.token, id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] })
  });
}
export {
  useDeleteExpense as a,
  useCreateExpense as b,
  useEditExpense as c,
  useListExpenses as u
};
