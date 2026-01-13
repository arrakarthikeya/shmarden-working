'use client';

import { useState } from 'react';
import { Map } from '@/components/Map';
import { ParcelPanel } from '@/components/ParcelPanel';
import { useParcels } from '@/hooks/useParcels';

export default function Home() {
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(null);
  const { data: parcels, isLoading, error } = useParcels();

  if (isLoading) {
    return <div className="loading">loading...</div>;
  }

  if (error) {
    return <div className="error">Error loading parcels: {error.message}</div>;
  }

  const selectedParcel = parcels?.find((p) => p.id === selectedParcelId);

  return (
    <div className="app-container">
      <div className="map-container">
        <Map
          parcels={parcels || []}
          selectedParcelId={selectedParcelId}
          onParcelClick={setSelectedParcelId}
        />
      </div>
      {selectedParcel && (
        <ParcelPanel
          parcel={selectedParcel}
          onClose={() => setSelectedParcelId(null)}
        />
      )}
    </div>
  );
}
