import type { Request, Response } from "express";
import { EmployeesService } from "../service/employees.js";

export class EmployeesController {
    constructor(private employeesService: EmployeesService) {}

    async getAll(_req: Request, res: Response): Promise<Response> {
        try {
            const employees = await this.employeesService.getAll();
            return res.json(employees);
        } catch (error) {
            return res.status(500).json({ error: "Failed to fetch employees" });
        }
    }

    async getById(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "Missing employee ID" });
            
            const employee = await this.employeesService.getById(id as string);

            
            if (!Object.keys(employee).length) {
                return res.status(404).json({ error: "Employee not found" });
            }

            return res.json(employee);
        } catch (error) {
            return res.status(500).json({ error: "Failed to fetch employee" });
        }
    }
}
