# MerchantGuard Agent Skills

Security, compliance, and trust verification skills for AI coding agents. Built by [MerchantGuard](https://www.merchantguard.ai) — the compliance layer for the AI agent economy.

## Skills

| Skill | What It Does |
|-------|-------------|
| **mystery-shopper** | 10-probe AI agent security audit (PII handling, prompt injection, auth, ethics) |
| **guardscan** | 3-layer URL/agent scanner: 102 patterns + VirusTotal + LLM Judge |
| **vamp-compliance** | Visa VAMP threshold checker for merchants |
| **agent-certification** | TrustVerdict agent certification (Mystery Shopper + GuardScan + Identity) |
| **high-risk-coach** | AI compliance coaching for high-risk merchant verticals |

## Install

```bash
# Install all skills
npx skills add MerchantGuard/agent-skills

# Install a specific skill
npx skills add MerchantGuard/agent-skills --skill mystery-shopper
npx skills add MerchantGuard/agent-skills --skill guardscan
```

## Supported Agents

Works with Claude Code, Cursor, GitHub Copilot, Windsurf, Cline, Gemini CLI, and 30+ other AI coding agents.

## API Access

All skills call the MerchantGuard API at `https://www.merchantguard.ai/api/v2/`.

- **GuardScan** and **GuardScore** are free
- **Mystery Shopper** probes are $0.05 each via [x402 USDC](https://www.x402.org/) or Stripe packs
- **Agent Certification** combines all products into a TrustVerdict score

## Links

- [MerchantGuard](https://www.merchantguard.ai)
- [API Documentation](https://www.merchantguard.ai/docs/mcp)
- [MCP Server](https://merchantguard-mcp-810654658669.us-central1.run.app) (25 tools for Claude.ai)
- [npm: mystery-shopper](https://www.npmjs.com/package/mystery-shopper)

## License

Apache 2.0
