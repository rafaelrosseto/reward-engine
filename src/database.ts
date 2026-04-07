import { type Employee, type Rule } from './types/index.js';


export class Database {
    private employees: Employee[] = [
        { id: "emp_1", name: "Rafael", point_balance: 0 }
    ];
    private rules: Rule[] = [];
    private processedEventIds = new Set<string>();

    async saveEmployee(employee: Employee): Promise<void> {
        const index = this.employees.findIndex(e => e.id === employee.id);
        if (index !== -1) {
            this.employees[index] = employee;
        } else {
            this.employees.push(employee);
        }
    }

    async getEmployeeById(id: string): Promise<Employee | object> {
        return this.employees.find(e => e.id === id) || {};
    }

    async saveRule(rule: Rule): Promise<void> {
        const index = this.rules.findIndex(r => r.id === rule.id);
        if (index !== -1) {
            this.rules[index] = rule;
        } else {
            this.rules.push(rule);
        }
    }

    async getRuleById(id: string): Promise<Rule | object> {
        return this.rules.find(r => r.id === id) || {};
    }

    async getAllRules(): Promise<Rule[]> {
        return this.rules;
    }

    async deleteRule(id: string): Promise<boolean> {
        const index = this.rules.findIndex(r => r.id === id);
        if (index !== -1) {
            this.rules.splice(index, 1);
            return true;
        }
        return false;
    }

    async saveProcessedEventId(id: string): Promise<void> {
        this.processedEventIds.add(id);
    }

    async getProcessedEventId(id: string): Promise<boolean> {
        return this.processedEventIds.has(id);
    }
}

export const database = new Database();