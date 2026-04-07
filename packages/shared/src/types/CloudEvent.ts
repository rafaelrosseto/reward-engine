export interface CloudEvent {
  id: string;
  employee_id: string;
  type: string;
  timestamp: string;
  metadata: Record<string, unknown>;
}