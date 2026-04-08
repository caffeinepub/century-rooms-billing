import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateSaleRequest,
  Invoice,
  PaymentMethod,
  Sale,
  SaleId,
} from "../types";
import { useAuth } from "./useAuth";

export function useListSales() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Sale[]>({
    queryKey: ["sales"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listSales(user.token);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useGetSale(id: SaleId) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Sale | null>({
    queryKey: ["sales", id.toString()],
    queryFn: async () => {
      if (!actor || !user) return null;
      return actor.getSale(user.token, id);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useCreateSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<Sale, Error, CreateSaleRequest>({
    mutationFn: async (req) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.createSale(user.token, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] }),
  });
}

export function useFinishSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<Sale | null, Error, SaleId>({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.finishSale(user.token, id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sales"] });
    },
  });
}

export function useGenerateInvoice() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<
    Invoice | null,
    Error,
    { saleId: SaleId; taxPercent: number; paymentMethod: PaymentMethod }
  >({
    mutationFn: async ({ saleId, taxPercent, paymentMethod }) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.generateInvoice(
        user.token,
        saleId,
        taxPercent,
        paymentMethod,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["sales"] });
    },
  });
}

export function useDeleteSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation<boolean, Error, SaleId>({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.deleteSale(user.token, id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sales"] });
      qc.invalidateQueries({ queryKey: ["invoices"] });
    },
  });
}
