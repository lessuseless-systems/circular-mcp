import { toolPaths } from "../tools/paths.js";
import { Tool } from "@modelcontextprotocol/sdk/types.js";

export interface ApiTool {
  function: (args: any) => Promise<any>;
  definition: {
    function: {
      name: string;
      description?: string;
      parameters?: {
        type: string;
        properties: Record<string, any>;
        required?: string[];
      };
      [key: string]: any;
    };
    [key: string]: any;
  };
  path?: string;
  [key: string]: any;
}

/**
 * Discovers and loads available tools from the tools directory
 * @returns {Promise<ApiTool[]>} Array of tool objects
 */
export async function discoverTools(): Promise<ApiTool[]> {
  const tools = await Promise.all(
    toolPaths.map(async (file) => {
      const { apiTool } = await import(`../tools/${file}`);
      return { ...apiTool, path: file } as ApiTool;
    })
  );

  // deduplicate tool names
  const nameCounts: Record<string, number> = {};

  return tools.map((tool) => {
    const name = tool.definition?.function?.name;
    if (!name) return tool as ApiTool;

    nameCounts[name] = (nameCounts[name] || 0) + 1;

    if (nameCounts[name] > 1) {
      tool.definition.function.name = `${name}_${nameCounts[name]}`;
    }

    return tool as ApiTool;
  });
}
