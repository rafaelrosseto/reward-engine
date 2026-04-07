import type { RawEvent, CloudEvent } from '@reward-engine/shared';

export const mapRawToEvent = (raw: RawEvent): CloudEvent => {
  let type = 'unknown';
  if (raw.clockInTime && !raw.clockOutTime) type = 'clock_in';
  if (raw.clockOutTime) type = 'clock_out';
  if (raw.documentation) type = 'note_added';

  return {
    id: raw.id,
    employee_id: raw.profileId,
    type,
    timestamp: raw.createdAt,
    metadata: {
      correctclockinmethod: raw.correctClockInMethod,
      documentation: raw.documentation,
      scheduled_start: raw.scheduledStartTime,
      scheduled_end: raw.scheduledEndTime,
    }

  };
};