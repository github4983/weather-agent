# Weather Agent Template

This is a template project that demonstrates how to create a weather agent using the Mastra framework. The agent can provide weather information and forecasts based on user queries.

## Overview

The Weather Agent template showcases how to:

- Create an AI-powered agent using Mastra framework
- Implement weather-related workflows
- Handle user queries about weather conditions
- Integrate with LMStudio for natural language processing

## Setup

1. Copy `.env.example` to `.env` and fill in your API keys.
2. Install dependencies: `pnpm install`
3. Run the project: `pnpm dev`.

## Environment Variables

- `LMSTUDIO_API_KEY`: Your LMStudio API key.
- `LMSTUDIO_BASE_URL`: LMStudio server base URL (default: `http://100.78.95.83:20001/v1`).
- `MODEL`: Optional model override (defaults to `lmstudio/qwen/qwen3-30b-a3b-2507`).
