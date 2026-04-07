export interface Rule {
  id: string;
  name: string;
  eventType: string;
  condition: {
    field: string;
    operator: 'eq' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains';
    value: string | number | boolean;
  };
  points: number;
}