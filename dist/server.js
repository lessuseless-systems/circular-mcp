import dotenv from "dotenv";
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerTools } from "./tools/index.js";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });
const SERVER_NAME = "circular-mcp-ts";
export async function createServer() {
    const server = new McpServer({
        name: SERVER_NAME,
        version: "1.0.8",
    });
    await registerTools(server);
    return server;
}
export async function setupStreamableHttp() {
    const app = express();
    app.use(express.json());
    app.post("/mcp", async (req, res) => {
        try {
            const server = await createServer();
            const transport = new StreamableHTTPServerTransport({
                sessionIdGenerator: undefined,
            });
            res.on("close", async () => {
                await transport.close();
                await server.close();
            });
            await server.connect(transport);
            await transport.handleRequest(req, res, req.body);
        }
        catch (error) {
            console.error("Error handling MCP request:", error);
            if (!res.headersSent) {
                res.status(500).json({
                    jsonrpc: "2.0",
                    error: {
                        code: -32603,
                        message: "Internal server error",
                    },
                    id: null,
                });
            }
        }
    });
    const port = process.env.PORT || 3001;
    app.listen(port, () => {
        console.log(`[Streamable HTTP Server] running at http://127.0.0.1:${port}/mcp`);
    });
}
export async function setupSSE() {
    const app = express();
    const transports = {};
    const servers = {};
    app.get("/sse", async (_req, res) => {
        const server = await createServer();
        const transport = new SSEServerTransport("/messages", res);
        transports[transport.sessionId] = transport;
        servers[transport.sessionId] = server;
        res.on("close", async () => {
            delete transports[transport.sessionId];
            await server.close();
            delete servers[transport.sessionId];
        });
        await server.connect(transport);
    });
    app.post("/messages", async (req, res) => {
        const sessionId = req.query.sessionId;
        const transport = transports[sessionId];
        const server = servers[sessionId];
        if (transport && server) {
            await transport.handlePostMessage(req, res);
        }
        else {
            res.status(400).send("No transport/server found for sessionId");
        }
    });
    const port = process.env.PORT || 3001;
    app.listen(port, () => {
        console.log(`[SSE Server] is running:`);
        console.log(`  SSE stream:    http://127.0.0.1:${port}/sse`);
        console.log(`  Message input: http://127.0.0.1:${port}/messages`);
    });
}
export async function setupStdio() {
    const server = await createServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    process.on("SIGINT", async () => {
        await server.close();
        process.exit(0);
    });
}
export async function run(args = process.argv.slice(2)) {
    const isStreamableHttp = args.includes("--streamable-http");
    const isSSE = args.includes("--sse");
    if (isStreamableHttp && isSSE) {
        console.error("Error: Cannot specify both --streamable-http and --sse");
        process.exit(1);
    }
    if (isStreamableHttp) {
        await setupStreamableHttp();
    }
    else if (isSSE) {
        await setupSSE();
    }
    else {
        await setupStdio();
    }
}
