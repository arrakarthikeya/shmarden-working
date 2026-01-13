'use client';

import { useParcelHistory } from '@/hooks/useParcelHistory';

interface ParcelHistoryProps {
  parcelId: string;
}

export function ParcelHistory({ parcelId }: ParcelHistoryProps) {
  const { data: history, isLoading, error } = useParcelHistory(parcelId);

  if (isLoading) {
    return <div className="loading">Loading history...</div>;
  }

  if (error) {
    return (
      <div className="error">
        Error loading history: {error.message}
      </div>
    );
  }

  if (!history || history.length === 0) {
    return <p>No history available for this parcel.</p>;
  }

  return (
    <div>
      {history.map((item, index) => (
        <div key={index} className="history-item">
          <div className="history-date">{item.date}</div>
          <div className="history-event">{item.event}</div>
          <div className="history-details">{item.details}</div>
        </div>
      ))}
    </div>
  );
}
