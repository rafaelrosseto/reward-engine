import { RulesService } from "../service/rules.js";
import type { Request, Response } from "express";
import { type Rule, type IdParam, type ErrorResponse } from "@reward-engine/shared";

export class RulesController {
    constructor(private rulesService: RulesService) {}

    async getAll(req: Request, res: Response<Rule[]>) {
        const rules = await this.rulesService.getAll();
        return res.json(rules);
    }

    async getById(req: Request<IdParam>, res: Response<Rule | ErrorResponse>) {
        const rule = await this.rulesService.getById(req.params.id);
        if (!rule || Object.keys(rule).length === 0) {
            return res.status(404).json({ error: 'Rule not found' });
        }
        return res.json(rule as Rule);
    }

    async create(req: Request<Record<string, never>, Rule | ErrorResponse, Rule>, res: Response<Rule | ErrorResponse>) {
        if (!req.body.name || !req.body.eventType) {
            return res.status(400).json({ error: 'Missing required rule fields' });
        }
        const rule = await this.rulesService.create(req.body);
        return res.status(201).json(rule);
    }


    async update(req: Request<IdParam, Rule | ErrorResponse, Rule>, res: Response<Rule | ErrorResponse>) {
        const rule = await this.rulesService.update(req.params.id, req.body);
        if (!rule) {
            return res.status(404).json({ error: 'Rule not found' });
        }
        return res.json(rule);
    }

    async delete(req: Request<IdParam>, res: Response<{ success: boolean } | ErrorResponse>) {
        const success = await this.rulesService.delete(req.params.id);
        if (!success) {
            return res.status(404).json({ error: 'Rule not found' });
        }
        return res.json({ success });
    }
}