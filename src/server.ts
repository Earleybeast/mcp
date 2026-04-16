#!/usr/bin/env node
/**
 * Pre-alpha MCP server scaffold.
 *
 * This is the minimum viable MCP surface: one tool, mock data, no persistence.
 * Its job is to prove the architecture — an AI-native personal finance platform
 * where every capability is an MCP tool — is real and runnable, not vaporware.
 *
 * Non-goals for this scaffold:
 *   - No banking connector (SimpleFIN/Plaid come in Phase 1).
 *   - No AI categorization (layered rule + local LLM comes in Phase 2).
 *   - No persistence (SQLite comes in Phase 1).
 *
 * Run with: `npm run dev`
 * Inspect with: `npx @modelcontextprotocol/inspector npm run dev`
 */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

type Account = {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit_card";
  balance_cents: number;
  currency: "USD";
};

const MOCK_ACCOUNTS: Account[] = [
  {
    id: "acc_demo_checking",
    name: "Everyday Checking",
    type: "checking",
    balance_cents: 342_15,
    currency: "USD",
  },
  {
    id: "acc_demo_savings",
    name: "Rainy Day Savings",
    type: "savings",
    balance_cents: 8_420_00,
    currency: "USD",
  },
  {
    id: "acc_demo_cc",
    name: "Travel Rewards Card",
    type: "credit_card",
    balance_cents: -127_88,
    currency: "USD",
  },
];

const server = new Server(
  {
    name: "personal-finance-mcp",
    version: "0.0.1",
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "list_accounts",
      description:
        "List the user's financial accounts with current balances. " +
        "Pre-alpha: returns mock data. Real banking connector (SimpleFIN) arrives in Phase 1.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "list_accounts") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            accounts: MOCK_ACCOUNTS,
            notice:
              "Mock data. Real banking connectors arrive in Phase 1 (SimpleFIN primary).",
          },
          null,
          2,
        ),
      },
    ],
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Intentionally no stdout log — MCP stdio transport reserves stdout for protocol frames.
  console.error("[personal-finance-mcp] stdio server ready");
}

main().catch((err) => {
  console.error("[personal-finance-mcp] fatal:", err);
  process.exit(1);
});
