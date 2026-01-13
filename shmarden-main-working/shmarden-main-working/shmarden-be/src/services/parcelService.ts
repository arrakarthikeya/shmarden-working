import parcelsData from "../data/parcels.json";
import type {
  Parcel,
  ParcelHistory,
  ParcelNote,
} from "@shmarden-utils/types/index";

// In-memory storage for notes
const notes: Map<string, ParcelNote[]> = new Map();

function normalizeAssessedValue(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const normalized = value.replace(/[^0-9.-]/g, "");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function normalizeParcel(parcel: any): Parcel {
  return {
    ...parcel,
    assessedValue: normalizeAssessedValue(parcel?.assessedValue),
  } as Parcel;
}

export function getAllParcels(): Parcel[] {
  return (parcelsData as unknown[]).map(normalizeParcel);
}

export function getParcelById(id: string): Parcel | undefined {
  const parcels = getAllParcels();
  return parcels.find((p) => p.id === id);
}

export function getParcelHistory(id: string): ParcelHistory[] {
  // Mock history data
  const historyMap: Record<string, ParcelHistory[]> = {
    "parcel-001": [
      {
        date: "2024-01-15",
        event: "Sold",
        details: "Sold to John Smith for $145,000",
      },
      {
        date: "2023-06-01",
        event: "Rezoned",
        details: "Changed from A-1 to R-1",
      },
      {
        date: "2020-03-20",
        event: "Assessment",
        details: "Assessed value updated to $140,000",
      },
    ],
    "parcel-002": [
      {
        date: "2023-11-10",
        event: "Sold",
        details: "Sold to Jane Doe for $220,000",
      },
      {
        date: "2022-08-15",
        event: "Permit",
        details: "Building permit issued for garage",
      },
    ],
    "parcel-003": [
      {
        date: "2024-02-01",
        event: "Lease",
        details: "Commercial lease signed with retail tenant",
      },
      {
        date: "2023-01-01",
        event: "Rezoned",
        details: "Changed from R-2 to C-1",
      },
    ],
  };
  return historyMap[id] || [];
}

export function addNote(
  parcelId: string,
  content: string,
  createdBy: string,
): ParcelNote {
  const note: ParcelNote = {
    id: `note-${Date.now()}`,
    parcelId,
    content,
    createdAt: new Date().toISOString(),
    createdBy,
  };

  const parcelNotes = notes.get(parcelId) || [];
  parcelNotes.push(note);
  notes.set(parcelId, parcelNotes);

  return note;
}

export function getParcelNotes(parcelId: string): ParcelNote[] {
  return notes.get(parcelId) || [];
}
