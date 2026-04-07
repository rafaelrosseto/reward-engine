import type { Request, Response } from "express";
import { type CloudEvent, type Employee, type EventProcessResult } from "../types/index.js";
import { evaluateRule } from "../service/engine.js";
import { Database } from "../database.js";

export class EventsController {
    constructor(private database: Database) {}

    async handle(req: Request<Record<string, never>, EventProcessResult[], CloudEvent[]>, res: Response<EventProcessResult[]>): Promise<Response> {
        const events = req.body;
  
        const results = await Promise.all(events.map(async (event: CloudEvent) => {
            if (await this.database.getProcessedEventId(event.id)) {
                return { id: event.id, status: 'skipped', reason: 'duplicate' } as EventProcessResult;
            }

            const employee = await this.database.getEmployeeById(event.employee_id) as Employee;
            if (!employee.id) return { id: event.id, status: 'error', reason: 'not_found' } as EventProcessResult;

            let pointsAwarded = 0;
            const rules = await this.database.getAllRules();
            
            rules.forEach(rule => {
                if (evaluateRule(rule, event)) {
                    employee.point_balance += rule.points;
                    pointsAwarded += rule.points;
                }
            });

            await this.database.saveProcessedEventId(event.id);
            await this.database.saveEmployee(employee);
            
            return { id: event.id, status: 'processed', pointsAwarded } as EventProcessResult;
        }));

        return res.json(results);
    }
}