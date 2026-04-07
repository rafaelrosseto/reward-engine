import type { CloudEvent, Employee, EventProcessResult, RawEvent } from "@reward-engine/shared";
import { Database } from "../database.js";
import { mapRawToEvent } from "../helper/helper.js";

import { evaluateRule } from "./engine.js";

export class EventsService {
    constructor(private database: Database) {}
    
    async processEvents(rawEvents: RawEvent[]): Promise<EventProcessResult[]> {
        const rules = await this.database.getAllRules();
        const results: EventProcessResult[] = [];
        const CHUNK_SIZE = 1000;

        for (let i = 0; i < rawEvents.length; i += CHUNK_SIZE) {
            const chunk = rawEvents.slice(i, i + CHUNK_SIZE);
            console.log(`🚀 Processing batch ${Math.floor(i / CHUNK_SIZE) + 1} of ${Math.ceil(rawEvents.length / CHUNK_SIZE)}...`);
            
            const chunkResults = await Promise.all(chunk.map(async (raw: RawEvent) => {
                const event = mapRawToEvent(raw);
                
                if (await this.database.getProcessedEventId(event.id)) {
                    return { id: event.id, status: 'skipped', reason: 'duplicate' } as EventProcessResult;
                }

                const employee = await this.database.getEmployeeById(event.employee_id) as Employee;
                if (!employee.id) return { id: event.id, status: 'error', reason: 'not_found' } as EventProcessResult;

                let pointsAwarded = 0;
                rules.forEach(rule => {
                    if (evaluateRule(rule, event)) {
                        employee.pointBalance += rule.points;
                        pointsAwarded += rule.points;
                    }
                });

                await this.database.saveProcessedEventId(event.id);
                await this.database.saveEmployee(employee);
                
                return { id: event.id, status: 'processed', pointsAwarded } as EventProcessResult;
            }));

            results.push(...chunkResults);
        }

        return results;
    }
}