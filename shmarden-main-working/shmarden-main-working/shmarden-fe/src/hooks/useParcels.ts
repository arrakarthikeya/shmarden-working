import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { Parcel } from "@shmarden-utils/types/index";

export function useParcels() {
  return useQuery({
    queryKey: ["parcels"],
    queryFn: async () => {
      const response = await apiFetch<Parcel[]>("/api/parcels");
      return response;
    },
  });
}

export function useParcel(id: string | null) {
  return useQuery({
    queryKey: ["parcel", id],
    queryFn: async () => {
      if (!id) return null;
      return apiFetch<Parcel>(`/api/parcels/${id}`);
    },
    enabled: !!id,
  });
}
