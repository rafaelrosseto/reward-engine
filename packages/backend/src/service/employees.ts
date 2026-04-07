import { type Employee } from "@reward-engine/shared";
import { Database } from "../database.js";

export class EmployeesService {
    constructor(private database: Database) {}

    async getAll(): Promise<Employee[]> {
        return this.database.getAllEmployees();
    }

    async getById(id: string): Promise<Employee | object> {
        return this.database.getEmployeeById(id);
    }
}
