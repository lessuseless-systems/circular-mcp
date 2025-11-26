import { toolPaths } from "./paths.js";
export async function registerTools(server) {
    for (const path of toolPaths) {
        const module = await import(`./${path}`);
        // Support both old and new structures during migration
        if (module.apiTool) {
            // Old structure - skip or adapt if possible, but we are refactoring all of them
            // For now, let's assume we will refactor all of them.
            // actually, let's just log a warning if we encounter the old structure
            console.warn(`Skipping legacy tool at ${path}. Please refactor to new structure.`);
            continue;
        }
        const { toolName, toolDescription, toolParameters, execute } = module;
        if (!toolName || !execute) {
            console.warn(`Invalid tool module at ${path}`);
            continue;
        }
        server.tool(toolName, toolDescription || "", toolParameters || {}, execute);
    }
}
export async function getToolDefinitions() {
    const tools = [];
    for (const path of toolPaths) {
        const module = await import(`./${path}`);
        if (module.apiTool) {
            tools.push({
                name: module.apiTool.definition.function.name,
                description: module.apiTool.definition.function.description,
                inputSchema: module.apiTool.definition.function.parameters,
                path
            });
            continue;
        }
        const { toolName, toolDescription, toolParameters } = module;
        if (toolName) {
            tools.push({
                name: toolName,
                description: toolDescription,
                inputSchema: toolParameters,
                path
            });
        }
    }
    return tools;
}
