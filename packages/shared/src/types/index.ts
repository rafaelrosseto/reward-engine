import type { CloudEvent } from './CloudEvent.js';
import type { Employee } from './Employee.js';
import type { Rule } from './Rule.js';
import type { RawEvent } from './RawEvent.js';

export interface IdParam {
  id: string;
}

export interface ErrorResponse {
  error: string;
}

export interface EventProcessResult {
  id: string;
  status: 'processed' | 'skipped' | 'error';
  reason?: string;
  pointsAwarded?: number;
}

export type {
  RawEvent,
  CloudEvent,
  Employee,
  Rule
};