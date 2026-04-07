# Jolly Engine - High Performance Reward System

Jolly Engine is a high-performance, real-time reward and event processing system. It allows organizations to define complex rule-based rewards (points) that are triggered by incoming system events (e.g., employee clock-ins, documentation additions).

## 🏗️ Architecture

The project is structured as a TypeScript monorepo using `npm workspaces`:

- **`packages/backend`**: Express-based server with a high-performance rule evaluation engine and batch event processor.
- **`packages/frontend`**: Premium React dashboard built with Vite, Tailwind CSS, and Framer Motion.
- **`packages/shared`**: Shared TypeScript interfaces and types for consistency across the stack.

## 🚀 Quick Start

### Prerequisites
- Node.js (v20+)
- npm (v10+)

### Setup
1. **Install dependencies** from the root:
   ```bash
   npm install
   ```

2. **Setup environment variables**:
   Follow the `.env.example` files in `packages/backend` and `packages/frontend`.

3. **Run the development environment**:
   ```bash
   npm run dev
   ```
   This will start both the backend (port 3000) and frontend (Vite port) concurrently.

## 🧪 Testing

The system includes a comprehensive integration and E2E test suite.

```bash
# Run all backend tests
npm test -w @reward-engine/backend
```

## 💎 Features

- **Batch Event Processing**: Handles 10,000+ events with chunking.
- **Rule Engine**: Type-aware logical condition evaluation.
- **Premium UI**: Glassmorphism design, real-time balance directory, and dynamic rule management.

## 🛠️ How to Process Events

Once the backend is running, you can ingest the sample events batch via `curl` (requires API Key):

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: reward-engine-key-2024" \
  -d @events.json \
  http://localhost:3000/events
```


