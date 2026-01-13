// Type validation - this file exists to validate data matches expected types
// This causes build failures when types don't match

import type { Parcel } from './index';

// Sample parcel data that SHOULD match Parcel interface
// BUG: assessedValue is string but interface expects number
export const sampleParcel: Parcel = {
  id: 'parcel-001',
  address: '123 Oak Street',
  geometry: {
    type: 'Polygon',
    coordinates: [[[-122.4, 37.7], [-122.4, 37.8], [-122.3, 37.8], [-122.3, 37.7], [-122.4, 37.7]]],
  },
  ownerName: 'John Smith',
  assessedValue: 150000,
  zoning: 'R-1',
  acreage: 0.25,
};
