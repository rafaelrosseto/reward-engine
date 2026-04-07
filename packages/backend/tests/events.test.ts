import request from 'supertest';
import { type Application } from 'express';
import { createApp } from '../src/app.js';
import { Database } from '../src/database.js';

const AUTH_HEADER = { 'X-API-KEY': 'reward-engine-key-2024' };

describe('Events API', () => {
  let app: Application;


  beforeEach(() => {
    const database = new Database();
    app = createApp(database);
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
        .set(AUTH_HEADER)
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
        .set(AUTH_HEADER)
        .send(invalidPayload as unknown as any[]);


      expect(response.status).toBe(400);
    });

    it('should return 401 without API Key', async () => {
        const response = await request(app)
          .post('/events')
          .send([]);
        expect(response.status).toBe(401);
    });
  });
});

