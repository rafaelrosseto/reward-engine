import request from 'supertest';
import express from 'express';
import { Api } from '../src/api.js';
import { Database } from '../src/database.js';

describe('End-to-End Reward Logic', () => {
  let app: express.Application;
  let database: Database;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    database = new Database();
    const api = new Api(database, app);
    api.initRoutes();
  });

  it('should award points when a rule matches and not when it does not', async () => {
    const employeeId = "08ecde05-0d64-45e4-8011-154d5ea2e290";
    
    // 1. Check initial balance
    const initialRes = await request(app).get(`/employees/${employeeId}`);
    const initialBalance = initialRes.body.pointBalance;

    // 2. Create a rule for clock_in with correct method
    await request(app)
      .post('/rules')
      .send({
        name: 'Perfect Clock In',
        eventType: 'clock_in',
        condition: {
          field: 'metadata.correctclockinmethod',
          operator: 'eq',
          value: 'true'
        },
        points: 15
      });

    // 3. Send a MATCHING event
    const matchingEvent = {
      id: "evt-match",
      profileId: employeeId,
      clockInTime: new Date().toISOString(),
      clockOutTime: null,
      correctClockInMethod: true // Maps to metadata.correctclockinmethod: true
    };

    await request(app)
      .post('/events')
      .send([matchingEvent]);

    // 4. Verify balance increased by 15
    const afterMatchRes = await request(app).get(`/employees/${employeeId}`);
    expect(afterMatchRes.body.pointBalance).toBe(initialBalance + 15);

    // 5. Send a NON-MATCHING event (wrong type)
    const nonMatchingEvent = {
        id: "evt-no-match",
        profileId: employeeId,
        clockInTime: null,
        clockOutTime: new Date().toISOString(), // Maps to clock_out type
        correctClockInMethod: true
    };

    await request(app)
      .post('/events')
      .send([nonMatchingEvent]);

    // 6. Verify balance did NOT change
    const afterNoMatchRes = await request(app).get(`/employees/${employeeId}`);
    expect(afterNoMatchRes.body.pointBalance).toBe(initialBalance + 15);

    // 7. Send an event with WRONG metadata value
    const wrongMetadataEvent = {
      id: "evt-wrong-meta",
      profileId: employeeId,
      clockInTime: new Date().toISOString(),
      clockOutTime: null,
      correctClockInMethod: false // Does not match "eq true"
    };

    await request(app)
      .post('/events')
      .send([wrongMetadataEvent]);

    // 8. Verify balance still did NOT change
    const finalRes = await request(app).get(`/employees/${employeeId}`);
    expect(finalRes.body.pointBalance).toBe(initialBalance + 15);
  });
});
