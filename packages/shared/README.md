# Jolly Engine - Shared Library

This package contains shared TypeScript interfaces and types for the Jolly Engine monorepo. It ensures that both the backend and frontend are synchronized with the same data structures.

## 📦 Key Types

- **`Rule`**: Definition of a reward rule with logical conditions.
- **`CloudEvent`**: The standardized event structure used by the engine.
- **`RawEvent`**: The early ingestion structure for incoming batch events.
- **`Employee`**: The basic employee definition including point balances.
- **`EventProcessResult`**: The response structure for processed event batches.

## 🚀 Usage

This package is installed as a local dependency in the other workspaces:

```json
"@reward-engine/shared": "1.0.0"
```
It is a simple type-only library for consistency across the monorepo.
