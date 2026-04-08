import { o as useActor, u as useAuth, p as useQuery, s as createActor } from "./index-DjqeBIie.js";
function useListInvoices() {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["invoices"],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.listInvoices(user.token);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
function useGetInvoice(id) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["invoices", id.toString()],
    queryFn: async () => {
      if (!actor || !user) return null;
      return actor.getInvoice(user.token, id);
    },
    enabled: !!actor && !isFetching && !!user
  });
}
function useSearchInvoices(term) {
  const { actor, isFetching } = useActor(createActor);
  const { user } = useAuth();
  return useQuery({
    queryKey: ["invoices", "search", term],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.searchInvoices(user.token, term);
    },
    enabled: !!actor && !isFetching && !!user && term.length > 0
  });
}
export {
  useSearchInvoices as a,
  useGetInvoice as b,
  useListInvoices as u
};
