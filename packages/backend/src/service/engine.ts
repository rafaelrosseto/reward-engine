import get from 'lodash.get';
import type { Rule, CloudEvent } from '@reward-engine/shared';

export const evaluateRule = (rule: Rule, event: CloudEvent): boolean => {
  if (rule.eventType !== event.type) return false;

  const { field, operator, value } = rule.condition;
  const actualValue = get(event, field);
  
  let compareValue: string | number | boolean = value;
  
  if (typeof actualValue === 'boolean' && typeof value === 'string') {
    compareValue = value.toLowerCase() === 'true';
  } else if (typeof actualValue === 'number' && typeof value === 'string') {
    const num = Number(value);
    if (!isNaN(num)) compareValue = num;
  }

  switch (operator) {
    case 'eq':
    case 'equal' as unknown as string: 
        return actualValue === compareValue;

    case 'gt': return actualValue > compareValue;
    case 'lt': return actualValue < compareValue;
    case 'gte': return actualValue >= compareValue;
    case 'lte': return actualValue <= compareValue;
    case 'contains': return actualValue?.toString().includes(compareValue.toString());
    default: return false;
  }
};