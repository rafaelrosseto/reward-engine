import type { Request, Response } from "express";
import type { EventProcessResult, RawEvent, ErrorResponse } from "@reward-engine/shared";

import { EventsService } from "../service/events.js";

export class EventsController {
    constructor(private eventsService: EventsService) {}

    async handle(req: Request<Record<string, never>, EventProcessResult[] | ErrorResponse, RawEvent[] | any>, res: Response<EventProcessResult[] | ErrorResponse>): Promise<any> {
        const events = req.body;
        if (!Array.isArray(events)) {
            return res.status(400).json({ error: 'Batch events payload must be an array' });
        }
        const results = await this.eventsService.processEvents(events);
        return res.json(results);
    }


}