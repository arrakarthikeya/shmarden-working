import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { ParcelHistory } from "@shmarden-utils/types/index";

export function useParcelHistory(parcelId: string | null) {
  return useQuery({
    queryKey: ["parcelHistory", parcelId],
    queryFn: async () => {
      if (!parcelId) return [];
      // This endpoint is NOT implemented in the backend - intentional bug
      return apiFetch<ParcelHistory[]>(`/api/parcels/${parcelId}/history`);
    },
    enabled: !!parcelId,
  });
}
