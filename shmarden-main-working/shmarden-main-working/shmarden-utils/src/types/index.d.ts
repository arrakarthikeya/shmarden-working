import type { Polygon, MultiPolygon } from 'geojson';
export interface Parcel {
    id: string;
    address: string;
    geometry: Polygon | MultiPolygon;
    ownerName: string;
    assessedValue: number;
    zoning: string;
    acreage: number;
}
export interface ParcelHistory {
    date: string;
    event: string;
    details: string;
}
export interface ParcelNote {
    id: string;
    parcelId: string;
    content: string;
    createdAt: string;
    createdBy: string;
}
export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}
export interface ChatRequest {
    message: string;
    parcelId?: string;
}
export interface ChatResponse {
    response: string;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
//# sourceMappingURL=index.d.ts.map