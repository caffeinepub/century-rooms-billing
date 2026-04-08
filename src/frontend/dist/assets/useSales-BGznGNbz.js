import { p as useActor, u as useAuth, q as useQuery, s as useQueryClient, t as createActor } from "./index-TIVMaTL7.js";
import { u as useMutation } from "./useMutation-CM5RyAkx.js";
function useListSales() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["sales"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listSales(user.token);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
function useCreateSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.createSale(user.token, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] })
  });
}
function useFinishSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.finishSale(user.token, id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sales"] });
    }
  });
}
function useGenerateInvoice() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ saleId, taxPercent, paymentMethod }) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.generateInvoice(
        user.token,
        saleId,
        taxPercent,
        paymentMethod
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["sales"] });
    }
  });
}
function useDeleteSale() {
  const { actor } = useActor(createActor);
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor || !user) throw new Error("Not authenticated");
      return actor.deleteSale(user.token, id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sales"] });
      qc.invalidateQueries({ queryKey: ["invoices"] });
    }
  });
}
export {
  useFinishSale as a,
  useGenerateInvoice as b,
  useDeleteSale as c,
  useCreateSale as d,
  useListSales as u
};
