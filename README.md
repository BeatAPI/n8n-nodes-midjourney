<p align="center">
  <a href="https://beatapi.io/midjourney-api?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney">
    <img src="https://cdn.beatapi.io/blog/midjourney-api-pricing/cover-1200x630.webp" alt="Midjourney API for n8n by BeatAPI" width="100%" />
  </a>
</p>

[**Try Midjourney V9**](https://beatapi.io/midjourney-api?variant=mj-v9&utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [Prompt gallery](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [API docs](https://beatapi.io/docs/api-reference/image-api/mj-v9?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney)

[YouTube · V9 演示](https://www.youtube.com/watch?v=4RQqiC8I4Ng) · [Spotify · EP11](https://open.spotify.com/episode/2V1xLy5Jz8kV6KP7djeA9J)\
[日本語](https://www.youtube.com/watch?v=pgZFgEG4P0w) · [한국어](https://www.youtube.com/watch?v=CP7FsIsz2vA) · [Русский](https://www.youtube.com/watch?v=k_BJpT3mQMA)

# Midjourney V9 & V8.2 API for n8n (`n8n-nodes-midjourney`)

[![npm version](https://img.shields.io/npm/v/n8n-nodes-midjourney?style=flat-square&color=1258ff)](https://www.npmjs.com/package/n8n-nodes-midjourney)
[![CI](https://github.com/BeatAPI/n8n-nodes-midjourney/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/n8n-nodes-midjourney/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Midjourney API Overview](https://beatapi.io/midjourney-api?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [GitBook Guide](https://wmhub.gitbook.io/beatapi/model-guides/midjourney-v9-api-pricing-thinking-mode-and-4k-guide) · [GitHub Gallery (107 V9 Cases)](https://github.com/BeatAPI/awesome-midjourney-v9-prompts) · [SDK & Starter Kit](https://github.com/BeatAPI/midjourney-api) · [MCP Server](https://github.com/BeatAPI/midjourney-mcp) · [ComfyUI Nodes](https://github.com/BeatAPI/midjourney-comfyui)**

Automate **Midjourney V9 API (`mj-v9`)** and **Midjourney V8.2 API (`mj-v8.2`)** inside n8n — without Discord bots, cookies, or monthly subscriptions.

- **107 Verified Midjourney V9 Prompts & Outputs:** Browse live prompt recipes at [beatapi.io/midjourney-v9-prompts](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) or inspect the open GitHub catalog at [BeatAPI/awesome-midjourney-v9-prompts](https://github.com/BeatAPI/awesome-midjourney-v9-prompts).

V9 generation on BeatAPI costs **$0.085 per call for four Standard or HD images** or **$0.10 for one 4K image**. For thinking mode, append `--thinking` to `prompt` at Standard or HD only. Omit it for 4K.

## Install the Community Node

For existing workflows, keep `n8n-nodes-midjourney@1.0.1`. **The scoped package `@beatapi/n8n-nodes-midjourney` is pending publication.** The install commands below use the available unscoped package. Both register the same credential and node names. Install only one package per instance. The package prefix in saved node types changes, so test a copy of the workflow and reconnect credentials before switching. The HTTP workflows below use built-in nodes.

In self-hosted n8n, open **Settings → Community Nodes → Install** and enter:

```text
n8n-nodes-midjourney
```

Or install via npm in your custom nodes directory:

```sh
npm install n8n-nodes-midjourney
```

Create a **BeatAPI API** credential with your key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney).

## Import Ready Workflows (Works on n8n Cloud too)

| Workflow | Model & Cost | What it does |
| --- | --- | --- |
| [Midjourney V9 Generate & Poll](workflows/midjourney-v9-generate-and-vary.json) | `mj-v9` HD ($0.085/call, 4×~2K) | Submits a V9 HD image task, waits, and polls status |
| [Midjourney V8.2 Relax HD Batch](workflows/midjourney-v82-relax-hd-batch.json) | `mj-v8.2` Relax HD ($0.055/call) | Batch background generation at $0.055 including ~2K HD |
| [Describe Image to Prompts](workflows/midjourney-describe-to-reimagine.json) | `mj-v8.2` Describe ($0.02/call) | Reverse-prompts any HTTPS reference image into 4 prompts |

The node passes prompt flags through. Omit `--q` on V9. For V9 Standard or HD, supply at most one reference image when generating. For V9 4K, omit images and `--thinking`. V8.2 does not support 4K.

## Live `mj-v9` Pricing (Pay-As-You-Go)

- `quality: "standard"` — **$0.085/call** (4 images ~1K)
- `quality: "hd"` — **$0.085/call** (4 images ~2K)
- `quality: "4k"` — **$0.10/call** (1 single image ~6K long side; `generate` only)
- No Discord bot/cookies; failed or moderated tasks are **100% automatically refunded**.

[Model Overview](https://beatapi.io/midjourney-api?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [V9 Prompt Gallery](https://beatapi.io/midjourney-v9-prompts?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [Official API Reference](https://beatapi.io/docs/api-reference/image-api/mj-v9?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [GitBook Guide](https://wmhub.gitbook.io/beatapi/model-guides/midjourney-v9-api-pricing-thinking-mode-and-4k-guide) · [GitHub Gallery (107 V9 Cases)](https://github.com/BeatAPI/awesome-midjourney-v9-prompts) · [Pricing Guide](https://beatapi.io/blog/midjourney-api-pricing?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney) · [API Keys](https://beatapi.io/dashboard/apikeys?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-midjourney)
