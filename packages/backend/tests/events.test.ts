import request from 'supertest';
import express from 'express';
import { Api } from '../src/api.js';
import { Database } from '../src/database.js';

describe('Events API', () => {
  let app: express.Application;
  let database: Database;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    database = new Database();
    const api = new Api(database, app);
    api.initRoutes();
  });

  describe('POST /events', () => {
    it('should process a valid batch of events', async () => {
      const validEvent = {
        id: "event-1",
        profileId: "08ecde05-0d64-45e4-8011-154d5ea2e290",
        clockInTime: "2025-02-19T21:44:28.240Z",
        clockOutTime: null,
        scheduledStartTime: "2025-02-19T20:49:33.399Z",
        scheduledEndTime: "2025-02-20T02:12:29.629Z",
        correctClockInMethod: true
      };

      const response = await request(app)
        .post('/events')
        .send([validEvent]);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
    });

    it('should fail with a malformed payload', async () => {
      const invalidPayload = {
        notAnArray: 'this should be a batch'
      };

      const response = await request(app)
        .post('/events')
        .send(invalidPayload as any);

      // Current implementation might throw if it's not an array, 
      // but let's expect a non-200.
      expect(response.status).toBe(400);

    });
  });
});
