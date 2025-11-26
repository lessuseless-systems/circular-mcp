import { getToolDefinitions } from "../tools/index.js";
export function registerToolsCommand(program) {
    program
        .command("tools")
        .description("List all available API tools")
        .action(async () => {
        const tools = await getToolDefinitions();
        if (tools.length === 0) {
            console.log("No tools found.");
            return;
        }
        console.log("\nAvailable Tools:\n");
        // Group tools by workspace/collection
        const groupedTools = tools.reduce((acc, tool) => {
            // Extract workspace and collection from path
            const parts = (tool.path || "").split("/");
            const workspace = parts[1] || "Unknown Workspace";
            const collection = parts[2] || "Unknown Collection";
            if (!acc[workspace])
                acc[workspace] = {};
            if (!acc[workspace][collection])
                acc[workspace][collection] = [];
            acc[workspace][collection].push(tool);
            return acc;
        }, {});
        // Print tools in a hierarchical structure
        for (const [workspace, collections] of Object.entries(groupedTools)) {
            console.log(`Workspace: ${workspace}`);
            for (const [collection, tools] of Object.entries(collections)) {
                console.log(`  Collection: ${collection}`);
                tools.forEach(({ name, description, inputSchema }) => {
                    console.log(`    ${name}`);
                    console.log(`      Description: ${description || "No description provided"}`);
                    // Handle Zod schema or JSON schema
                    if (inputSchema) {
                        // For now, just say parameters are available, as printing Zod schema is complex
                        // If it's a JSON schema (legacy), we can print it
                        if (inputSchema.properties) {
                            console.log("      Parameters:");
                            Object.entries(inputSchema.properties).forEach(([name, details]) => {
                                console.log(`        - ${name}: ${details.description || "No description"}`);
                            });
                        }
                        else {
                            console.log("      Parameters: (Zod Schema)");
                        }
                    }
                    console.log("");
                });
            }
            console.log("");
        }
    });
}
