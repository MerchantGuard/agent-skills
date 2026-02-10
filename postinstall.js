#!/usr/bin/env node

const TEAL = '\x1b[38;5;37m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';
const CYAN = '\x1b[36m';

const cols = process.stdout.columns ?? 80;

if (cols >= 78) {
  console.log(`
${TEAL}███╗   ███╗███████╗██████╗  ██████╗██╗  ██╗ █████╗ ███╗   ██╗████████╗
████╗ ████║██╔════╝██╔══██╗██╔════╝██║  ██║██╔══██╗████╗  ██║╚══██╔══╝
██╔████╔██║█████╗  ██████╔╝██║     ███████║███████║██╔██╗ ██║   ██║
██║╚██╔╝██║██╔══╝  ██╔══██╗██║     ██╔══██║██╔══██║██║╚██╗██║   ██║
██║ ╚═╝ ██║███████╗██║  ██║╚██████╗██║  ██║██║  ██║██║ ╚████║   ██║
╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝
 ██████╗ ██╗   ██╗ █████╗ ██████╗ ██████╗
██╔════╝ ██║   ██║██╔══██╗██╔══██╗██╔══██╗
██║  ███╗██║   ██║███████║██████╔╝██║  ██║
██║   ██║██║   ██║██╔══██║██╔══██╗██║  ██║
╚██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝
 ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝${RESET}

 ${BOLD}The Compliance Layer for the AI Agent Economy${RESET}
 ${DIM}Security | Compliance | Trust Verification${RESET}

 ${CYAN}5 skills installed:${RESET}
 ${DIM}  mystery-shopper     10-probe AI agent security audit${RESET}
 ${DIM}  guardscan            3-layer URL/agent scanner${RESET}
 ${DIM}  vamp-compliance      Visa VAMP threshold checker${RESET}
 ${DIM}  agent-certification  TrustVerdict agent certification${RESET}
 ${DIM}  high-risk-coach      AI compliance coaching (14 verticals)${RESET}

 ${DIM}Docs:${RESET}    merchantguard.ai
 ${DIM}API:${RESET}     merchantguard.ai/api/v2/guard
 ${DIM}MCP:${RESET}     25 tools for Claude.ai
 ${DIM}Pricing:${RESET} GuardScan FREE | Probes $0.05 | Pro $499/mo
`);
} else {
  console.log(`
${TEAL}╔══════════════════════════════════════╗
║      MERCHANTGUARD                 ║
║      Agent Skills (5)              ║
╚══════════════════════════════════════╝${RESET}
${DIM}mystery-shopper | guardscan | vamp-compliance${RESET}
${DIM}agent-certification | high-risk-coach${RESET}
${DIM}merchantguard.ai${RESET}
`);
}
