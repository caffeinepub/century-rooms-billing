import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Invoice, InvoiceId } from "../types";
import { useAuth } from "./useAuth";

export function useListInvoices() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listInvoices(user.token);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useGetInvoice(id: InvoiceId) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Invoice | null>({
    queryKey: ["invoices", id.toString()],
    queryFn: async () => {
      if (!actor || !user) return null;
      return actor.getInvoice(user.token, id);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useSearchInvoices(term: string) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery<Invoice[]>({
    queryKey: ["invoices", "search", term],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.searchInvoices(user.token, term);
    },
    enabled: !!actor && !isFetching && !!user && term.length > 0,
  });
}
