import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreatePurchaseRequest, Purchase, PurchaseId } from "../types";
import { useAuth } from "./useAuth";

export function useListPurchases() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Purchase[]>({
    queryKey: ["purchases"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listPurchases(user.token);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useCreatePurchase() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<Purchase, Error, CreatePurchaseRequest>({
    mutationFn: async (req) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.createPurchase(user.token, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["purchases"] }),
  });
}

export function useEditPurchase() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<
    Purchase | null,
    Error,
    { id: PurchaseId; req: CreatePurchaseRequest }
  >({
    mutationFn: async ({ id, req }) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.editPurchase(user.token, id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["purchases"] }),
  });
}

export function useDeletePurchase() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<boolean, Error, PurchaseId>({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.deletePurchase(user.token, id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["purchases"] }),
  });
}
