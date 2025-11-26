#!/usr/bin/env node

import { Command } from "commander";
import { registerToolsCommand } from "./commands/tools.js";
import { run } from "./server.js";

const program = new Command();

// Register commands
registerToolsCommand(program);

// If no command is provided, run the server
if (process.argv.length === 2 || (process.argv.length > 2 && process.argv[2].startsWith("-"))) {
    run().catch(console.error);
} else {
    program.parse(process.argv);
}
