import request from 'supertest';
import express from 'express';
import { Api } from '../src/api.js';
import { Database } from '../src/database.js';

describe('Employees API', () => {
  let app: express.Application;
  let database: Database;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    database = new Database();
    const api = new Api(database, app);
    api.initRoutes();
  });

  describe('GET /employees', () => {
    it('should return the initial 100 employees', async () => {
      const response = await request(app).get('/employees');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('pointBalance');
    });
  });

  describe('GET /employees/:id', () => {
    it('should return 404 for a non-existent employee', async () => {
      const response = await request(app).get('/employees/999-invalid-id');
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Employee not found');
    });

    it('should return the employee if they exist', async () => {
      // Get all employees first to find a real ID
      const allRes = await request(app).get('/employees');
      const realId = allRes.body[0].id;

      const response = await request(app).get(`/employees/${realId}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(realId);
    });
  });
});
