import request from 'supertest';
import { type Application } from 'express';
import { createApp } from '../src/app.js';
import { Database } from '../src/database.js';

const AUTH_HEADER = { 'X-API-KEY': 'reward-engine-key-2024' };

describe('Rules API', () => {
  let app: Application;


  beforeEach(() => {
    const database = new Database();
    app = createApp(database);
  });

  describe('POST /rules', () => {
    it('should create a new rule successfully', async () => {
      const newRule = {
        name: 'Test Rule',
        eventType: 'clock_in',
        condition: {
          field: 'metadata.test',
          operator: 'eq',
          value: 'true'
        },
        points: 50
      };

      const response = await request(app)
        .post('/rules')
        .set(AUTH_HEADER)
        .send(newRule);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe('Test Rule');
      expect(response.body.points).toBe(50);
    });

    it('should fail when missing required fields', async () => {
      const invalidRule = {
        name: 'Invalid Rule'
      };

      const response = await request(app)
        .post('/rules')
        .set(AUTH_HEADER)
        .send(invalidRule);

      expect(response.status).toBe(400);
    });

    it('should return 401 without API Key', async () => {
        const response = await request(app)
          .post('/rules')
          .send({});
        expect(response.status).toBe(401);
    });
  });

  describe('GET /rules', () => {
    it('should return an empty list initially', async () => {
      const response = await request(app).get('/rules').set(AUTH_HEADER);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });
});

