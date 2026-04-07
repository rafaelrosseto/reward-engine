import express from 'express';
import { EventsController } from './controller/events.js';
import { RulesController } from './controller/rules.js';
import { EmployeesController } from './controller/employees.js';
import { RulesService } from './service/rules.js';
import { EventsService } from './service/events.js';
import { EmployeesService } from './service/employees.js';
import { Database } from './database.js';

export class Api {
    private app: express.Application;
    private eventsController: EventsController;
    private rulesController: RulesController;
    private employeesController: EmployeesController;

    constructor(database: Database, app: express.Application) {
        this.app = app;
        const rulesService = new RulesService(database);
        const eventsService = new EventsService(database);
        const employeesService = new EmployeesService(database);
        
        this.eventsController = new EventsController(eventsService);
        this.rulesController = new RulesController(rulesService);
        this.employeesController = new EmployeesController(employeesService);
    }



    initRoutes() {
        this.app.get('/rules', (req, res) => this.rulesController.getAll(req, res));
        this.app.get('/rules/:id', (req, res) => this.rulesController.getById(req, res));
        this.app.post('/rules', (req, res) => this.rulesController.create(req, res));
        this.app.put('/rules/:id', (req, res) => this.rulesController.update(req, res));
        this.app.delete('/rules/:id', (req, res) => this.rulesController.delete(req, res));

        this.app.post('/events', (req, res) => this.eventsController.handle(req, res));
        
        this.app.get('/employees', (req, res) => this.employeesController.getAll(req, res));
        this.app.get('/employees/:id', (req, res) => this.employeesController.getById(req, res));
    }
}