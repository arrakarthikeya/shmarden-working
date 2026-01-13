import request from 'supertest';
import app from '../src/index';

describe('Parcels API', () => {
  describe('GET /api/parcels', () => {
    it('should return an array of parcels', async () => {
      const response = await request(app).get('/api/parcels');
      expect(response.status).toBe(200);
      // Test expects raw array, but implementation returns { data: [...] }
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should return parcels with required fields', async () => {
      const response = await request(app).get('/api/parcels');
      expect(response.status).toBe(200);
      const parcels = Array.isArray(response.body) ? response.body : response.body.data;
      const parcel = parcels[0];
      expect(parcel).toHaveProperty('id');
      expect(parcel).toHaveProperty('address');
      expect(parcel).toHaveProperty('ownerName');
      expect(parcel).toHaveProperty('geometry');
    });

    it('should return assessedValue as a number', async () => {
      const response = await request(app).get('/api/parcels');
      expect(response.status).toBe(200);
      const parcels = Array.isArray(response.body) ? response.body : response.body.data;
      const parcel = parcels[0];
      // Parcel type defines assessedValue as number, not string
      expect(typeof parcel.assessedValue).toBe('number');
    });
  });

  describe('GET /api/parcels/:id', () => {
    it('should return a single parcel', async () => {
      const response = await request(app).get('/api/parcels/parcel-001');
      expect(response.status).toBe(200);
      expect(response.body.id).toBe('parcel-001');
    });

    it('should return 404 for non-existent parcel', async () => {
      const response = await request(app).get('/api/parcels/non-existent');
      expect(response.status).toBe(404);
    });
  });

  describe('GET /api/parcels/:id/history', () => {
    it('should return parcel history', async () => {
      const response = await request(app).get('/api/parcels/parcel-001/history');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should return history items with required fields', async () => {
      const response = await request(app).get('/api/parcels/parcel-001/history');
      expect(response.status).toBe(200);
      if (response.body.length > 0) {
        const item = response.body[0];
        expect(item).toHaveProperty('date');
        expect(item).toHaveProperty('event');
        expect(item).toHaveProperty('details');
      }
    });
  });

  describe('POST /api/parcels/:id/notes', () => {
    it('should add a note with valid auth', async () => {
      const response = await request(app)
        .post('/api/parcels/parcel-001/notes')
        .set('Authorization', 'Bearer mock-token')
        .send({ content: 'Test note', createdBy: 'tester' });

      // Should succeed with 201, but auth middleware has a bug
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.content).toBe('Test note');
    });

    it('should reject requests without auth', async () => {
      const response = await request(app)
        .post('/api/parcels/parcel-001/notes')
        .send({ content: 'Test note' });

      expect(response.status).toBe(401);
    });
  });
});
