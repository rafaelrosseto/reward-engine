export interface RawEvent {
  id: string;
  profileId: string;
  clockInTime: string | null;
  clockOutTime: string | null;
  scheduledStartTime: string;
  scheduledEndTime: string;
  correctClockInMethod: boolean;
  documentation: string | null;
  createdAt: string;
  updatedAt: string;
}