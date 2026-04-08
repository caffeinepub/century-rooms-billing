import { c as createLucideIcon, o as useActor, u as useAuth, p as useQuery, s as createActor } from "./index-DXllZRCA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode);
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
  Download as D,
  useSearchInvoices as a,
  useGetInvoice as b,
  useListInvoices as u
};
