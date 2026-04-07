import request from 'supertest';
import express from 'express';
import { Api } from '../src/api.js';
import { Database } from '../src/database.js';

describe('Rules API', () => {
  let app: express.Application;
  let database: Database;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    database = new Database();
    const api = new Api(database, app);
    api.initRoutes();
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
        .send(invalidRule);

      // Current implementation returns 500 or throws if not validated, 
      // but let's expect a non-200 status.
      expect(response.status).toBe(400);

    });
  });

  describe('GET /rules', () => {
    it('should return an empty list initially', async () => {
      const response = await request(app).get('/rules');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });
});
