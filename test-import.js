import { run, discoverTools } from "./dist/index.js";

async function test() {
    console.log("Testing imports...");
    try {
        const tools = await discoverTools();
        console.log(`Discovered ${tools.length} tools.`);
        console.log("Imports successful.");
    } catch (error) {
        console.error("Import failed:", error);
        process.exit(1);
    }
}

test();
