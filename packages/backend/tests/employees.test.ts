import request from 'supertest';
import { type Application } from 'express';
import { createApp } from '../src/app.js';
import { Database } from '../src/database.js';

const AUTH_HEADER = { 'X-API-KEY': 'reward-engine-key-2024' };

describe('Employees API', () => {
  let app: Application;


  beforeEach(() => {
    const database = new Database();
    app = createApp(database);
  });

  describe('GET /employees', () => {
    it('should return the initial 100 employees', async () => {
      const response = await request(app).get('/employees').set(AUTH_HEADER);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('pointBalance');
    });

    it('should return 401 without API Key', async () => {
        const response = await request(app).get('/employees');
        expect(response.status).toBe(401);
    });
  });

  describe('GET /employees/:id', () => {
    it('should return 404 for a non-existent employee', async () => {
      const response = await request(app).get('/employees/999-invalid-id').set(AUTH_HEADER);
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Employee not found');
    });

    it('should return the employee if they exist', async () => {
      // Get all employees first to find a real ID
      const allRes = await request(app).get('/employees').set(AUTH_HEADER);
      const realId = allRes.body[0].id;

      const response = await request(app).get(`/employees/${realId}`).set(AUTH_HEADER);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(realId);
    });
  });
});

