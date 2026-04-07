# Jolly Engine - Backend Service

The Jolly Engine backend is a high-performance Express server that evaluates incoming events against pre-defined rules to award reward points.

## 🚀 Key Features

- **Batch Processing**: Groups incoming raw events into chunks of 1,000 for high-throughput evaluation.
- **Rule Engine**: Type-aware evaluation for `clock_in`, `clock_out`, and `note_added` event types.
- **Data Persistence**: Lightweight in-memory database initialized from `employes.json`.

## 🛠️ Commands

### Start in Development
```bash
npm run dev
```

### Start in Production
```bash
npm start
```

### Run Testing Suite
```bash
npm test
```
The suite includes unit, integration (API), and E2E tests for rules, employees, and events.

## ⚙️ Environment Variables

Copy `.env.example` to `.env`.
- `PORT` (Default: 3000): The port the server will listen on.

## 📑 API Endpoints

- **`GET /rules`**: Retrieve all reward rules.
- **`POST /rules`**: Create a new rule.
- **`GET /employees`**: Retrieve all employees and their current point balances.
- **`POST /events`**: High-performance batch event ingestion.
