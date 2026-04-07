import { type Rule } from "../types/index.js";
import { Database } from "../database.js";

export class RulesService {
    constructor(private database: Database) {}

    async getAll(): Promise<Rule[]> {
        return this.database.getAllRules();
    }

    async getById(id: string): Promise<Rule | object> {
        return this.database.getRuleById(id);
    }

    async create(rule: Rule): Promise<Rule> {
        await this.database.saveRule(rule);
        return rule;
    }

    async update(id: string, rule: Rule): Promise<Rule | undefined> {
        const existing = await this.database.getRuleById(id);
        if (Object.keys(existing).length === 0) {
            return undefined;
        }
        await this.database.saveRule(rule);
        return rule;
    }

    async delete(id: string): Promise<boolean> {
        return await this.database.deleteRule(id);
    }
}