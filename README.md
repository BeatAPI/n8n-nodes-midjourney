<p align="center">
  <a href="https://beatapi.io/midjourney-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney">
    <img src="https://cdn.beatapi.io/blog/midjourney-api-pricing/cover-1200x630.webp" alt="Midjourney API for n8n by BeatAPI" width="100%" />
  </a>
</p>

# Midjourney V9 & V8.2 API for n8n (`n8n-nodes-midjourney`)

[![npm version](https://img.shields.io/npm/v/n8n-nodes-midjourney?style=flat-square&color=1258ff)](https://www.npmjs.com/package/n8n-nodes-midjourney)
[![CI](https://github.com/BeatAPI/n8n-nodes-midjourney/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/n8n-nodes-midjourney/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Midjourney API Docs](https://beatapi.io/midjourney-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) · [V9 Prompt Gallery (Web)](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) · [GitHub Gallery (107 V9 Cases)](https://github.com/BeatAPI/awesome-midjourney-v9-prompts) · [SDK & Starter Kit](https://github.com/BeatAPI/midjourney-api) · [MCP Server](https://github.com/BeatAPI/midjourney-mcp) · [ComfyUI Nodes](https://github.com/BeatAPI/midjourney-comfyui)**

Automate **Midjourney V9 API (`mj-v9`)** and **Midjourney V8.2 API (`mj-v8.2`)** inside n8n — without Discord bots, cookies, or monthly subscriptions.

- **107 Verified Midjourney V9 Prompts & Outputs:** Browse live prompt recipes at [beatapi.io/midjourney-v9-prompts](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) or inspect the open GitHub catalog at [BeatAPI/awesome-midjourney-v9-prompts](https://github.com/BeatAPI/awesome-midjourney-v9-prompts).

## Install the Community Node

In self-hosted n8n, open **Settings → Community Nodes → Install** and enter:

```text
n8n-nodes-midjourney
```

Or install via npm in your custom nodes directory:

```sh
npm install n8n-nodes-midjourney
```

Create a **BeatAPI API** credential with your key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney).

## Import Ready Workflows (Works on n8n Cloud too)

| Workflow | Model & Cost | What it does |
| --- | --- | --- |
| [Midjourney V9 Generate & Poll](workflows/midjourney-v9-generate-and-vary.json) | `mj-v9` HD ($0.06/call) | Submits a V9 HD image task, waits, and polls status |
| [Midjourney V8.2 Relax HD Batch](workflows/midjourney-v82-relax-hd-batch.json) | `mj-v8.2` Relax HD ($0.055/call) | Batch background generation at $0.055 including ~2K HD |
| [Describe Image to Prompts](workflows/midjourney-describe-to-reimagine.json) | `mj-v8.2` Describe ($0.02/call) | Reverse-prompts any HTTPS reference image into 4 prompts |

[Model Overview](https://beatapi.io/midjourney-api?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) · [V9 Prompt Gallery](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) · [GitHub Gallery (107 V9 Cases)](https://github.com/BeatAPI/awesome-midjourney-v9-prompts) · [Pricing Guide](https://beatapi.io/blog/midjourney-api-pricing?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney) · [API Keys](https://beatapi.io/dashboard/apikeys?utm_source=github&utm_medium=readme&utm_campaign=n8n-nodes-midjourney)
