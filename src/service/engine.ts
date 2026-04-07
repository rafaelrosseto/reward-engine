import get from 'lodash.get';
import { type Rule, type CloudEvent } from '../types/index.js';


export const evaluateRule = (rule: Rule, event: CloudEvent): boolean => {
  if (rule.eventType !== event.type) return false;

  const { field, operator, value } = rule.condition;
  const actualValue = get(event, field);

  switch (operator) {
    case 'eq': return actualValue === value;
    case 'gt': return actualValue > value;
    case 'lt': return actualValue < value;
    case 'gte': return actualValue >= value;
    case 'lte': return actualValue <= value;
    case 'contains': return actualValue?.includes(value);
    default: return false;
  }
};