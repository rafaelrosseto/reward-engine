import request from 'supertest';
import { type Application } from 'express';
import { createApp } from '../src/app.js';
import { Database } from '../src/database.js';

const AUTH_HEADER = { 'X-API-KEY': 'reward-engine-key-2024' };

describe('End-to-End Reward Logic', () => {
  let app: Application;


  let database: Database;

  beforeEach(() => {
    database = new Database();
    app = createApp(database);
  });


  it('should award points when a rule matches and not when it does not', async () => {
    const employeeId = "08ecde05-0d64-45e4-8011-154d5ea2e290";
    
    // 1. Check initial balance
    const initialRes = await request(app).get(`/employees/${employeeId}`).set(AUTH_HEADER);

    const initialBalance = initialRes.body.pointBalance;

    // 2. Create a rule for clock_in with correct method
    await request(app)
      .post('/rules')
      .set(AUTH_HEADER)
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
      .set(AUTH_HEADER)
      .send([matchingEvent]);


    // 4. Verify balance increased by 15
    const afterMatchRes = await request(app).get(`/employees/${employeeId}`).set(AUTH_HEADER);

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
      .set(AUTH_HEADER)
      .send([nonMatchingEvent]);


    // 6. Verify balance did NOT change
    const afterNoMatchRes = await request(app).get(`/employees/${employeeId}`).set(AUTH_HEADER);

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
      .set(AUTH_HEADER)
      .send([wrongMetadataEvent]);


    // 8. Verify balance still did NOT change
    const finalRes = await request(app).get(`/employees/${employeeId}`).set(AUTH_HEADER);

    expect(finalRes.body.pointBalance).toBe(initialBalance + 15);
  });
});
