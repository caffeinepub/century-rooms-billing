import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateExpenseRequest, Expense, ExpenseId } from "../types";
import { useAuth } from "./useAuth";

export function useListExpenses() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Expense[]>({
    queryKey: ["expenses"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listExpenses(user.token);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useCreateExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<Expense, Error, CreateExpenseRequest>({
    mutationFn: async (req) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.createExpense(user.token, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] }),
  });
}

export function useEditExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<
    Expense | null,
    Error,
    { id: ExpenseId; req: CreateExpenseRequest }
  >({
    mutationFn: async ({ id, req }) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.editExpense(user.token, id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] }),
  });
}

export function useDeleteExpense() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<boolean, Error, ExpenseId>({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.deleteExpense(user.token, id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expenses"] }),
  });
}
