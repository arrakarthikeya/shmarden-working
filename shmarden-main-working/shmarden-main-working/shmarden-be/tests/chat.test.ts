import request from 'supertest';
import app from '../src/index';

describe('Chat API', () => {
  describe('POST /api/chat', () => {
    it('should return a response for a valid message', async () => {
      const response = await request(app)
        .post('/api/chat')
        .send({ message: 'Hello' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('response');
      expect(typeof response.body.response).toBe('string');
    });

    it('should return 400 for missing message', async () => {
      const response = await request(app).post('/api/chat').send({});

      expect(response.status).toBe(400);
    });

    it('should include parcel context when parcelId is provided', async () => {
      const response = await request(app)
        .post('/api/chat')
        .send({ message: 'Tell me about the owner', parcelId: 'parcel-001' });

      expect(response.status).toBe(200);
      expect(response.body.response).toContain('John Smith');
    });
  });
});
