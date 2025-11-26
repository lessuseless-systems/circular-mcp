# Reorganize circular-mcp Following Cloudflare MCP Structure

Based on analysis of Cloudflare's MCP server repository, this plan reorganizes `circular-mcp` to follow enterprise monorepo patterns.

## User Review Required

> [!WARNING]
> This is a significant restructuring that will change the entire project layout. It will enable future scalability if you plan to add multiple MCP servers or share common code.

> [!IMPORTANT]
> Key changes:
> - Switch from npm to pnpm with workspace configuration  
> - Split into `apps/` and `packages/` directories
> - Extract common code into shared package
> - Each app gets its own Cloudflare Workers deployment configuration

## Key Observations from Cloudflare Structure

### Monorepo Setup
- Uses **pnpm** with workspaces (`pnpm-workspace.yaml`)
- **Turborepo** for build orchestration
- **Changesets** for version management
- Clear separation: `apps/*` and `packages/*`

### App Structure
Each app in `apps/` follows this pattern:
```
apps/ai-gateway/
├── src/
│   ├── tools/          # Tool implementations
│   │   └── *.tools.ts
│   ├── *.app.ts        # Main app entry
│   ├── *.context.ts    # Context/types
│   └── types.ts        # App-specific types
├── package.json        # App-specific deps
├── wrangler.jsonc      # Cloudflare Workers config
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

### Shared Package Structure
The `packages/mcp-common/` contains:
- `src/api/` - API client implementations
- `src/tools/` - Reusable tool implementations
- `src/types/` - Shared types
- Common utilities (auth, error handling, etc.)

## Proposed Changes

### Root Level

#### [NEW] [pnpm-workspace.yaml](file:///home/lessuseless/Projects/Orgs/lessuseless-systems/circular-mcp/pnpm-workspace.yaml)
```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

#### [MODIFY] [package.json](file:///home/lessuseless/Projects/Orgs/lessuseless-systems/circular-mcp/package.json)
- Make it private: `"private": true`
- Add workspace scripts for build/test orchestration
- Add `turbo` and `pnpm` configuration
- Remove app-specific dependencies (move to apps)

#### [NEW] [turbo.json](file:///home/lessuseless/Projects/Orgs/lessuseless-systems/circular-mcp/turbo.json)
Configure build pipeline for the monorepo.

---

### Apps Directory

#### [NEW] [apps/circular-protocol/](file:///home/lessuseless/Projects/Orgs/lessuseless-systems/circular-mcp/apps/circular-protocol/)
Entire server implementation moved here:

```
apps/circular-protocol/
├── src/
│   ├── tools/
│   │   └── circular-protocol.tools.ts  # Tool implementations
│   ├── circular-protocol.app.ts        # Main app (from src/server.ts)
│   ├── circular-protocol.context.ts    # Context/types
│   └── types.ts                        # App-specific types
├── package.json
├── wrangler.jsonc
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

---

### Packages Directory

#### [NEW] [packages/circular-common/](file:///home/lessuseless/Projects/Orgs/lessuseless-systems/circular-mcp/packages/circular-common/)
Shared code extracted from current implementation:

```
packages/circular-common/
├── src/
│   ├── api/
│   │   └── circular-api.ts      # API client for Circular Protocol
│   ├── tools/
│   │   └── *.tools.ts           # Shared tool utilities
│   ├── types/
│   │   └── circular.types.ts    # Shared type definitions
│   ├── constants.ts
│   ├── utils.ts
│   └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

### Migration Steps

1. **Setup pnpm**
   - Install pnpm globally
   - Create `pnpm-workspace.yaml`
   - Update root `package.json`

2. **Create Directory Structure**
   - Create `apps/` and `packages/` directories
   - Create `apps/circular-protocol/` subdirectory
   - Create `packages/circular-common/` subdirectory

3. **Extract Common Code**
   - Move API client logic to `packages/circular-common/src/api/`
   - Move shared types to `packages/circular-common/src/types/`
   - Move utilities to `packages/circular-common/src/`

4. **Refactor App**
   - Move `src/server.ts` → `apps/circular-protocol/src/circular-protocol.app.ts`
   - Move tools → `apps/circular-protocol/src/tools/circular-protocol.tools.ts`
   - Create `apps/circular-protocol/package.json` with dependencies
   - Create `apps/circular-protocol/wrangler.jsonc` for Cloudflare Workers deployment

5. **Update Tooling**
   - Add Turbo configuration
   - Update build scripts
   - Update import paths throughout

## Benefits

- **Scalability**: Easy to add new MCP servers (e.g., `apps/circular-analytics/`)
- **Code Reuse**: Shared packages prevent duplication
- **Independent Deployment**: Each app can be deployed separately
- **Professional Structure**: Follows industry best practices
- **Better Testing**: Isolated test suites per package/app

## Alternative: Simpler Approach

If monorepo is too complex for current needs, consider a **simplified reorganization**:

```
circular-mcp/
├── src/
│   ├── app.ts           # Main entry (from server.ts)
│   ├── context.ts       # Context/types
│   ├── cli.ts           # CLI entry
│   ├── tools/
│   │   └── *.tools.ts   # All tools
│   ├── api/
│   │   └── circular-api.ts
│   └── types/
│       └── index.ts
├── package.json
├── wrangler.jsonc       # Add Workers deployment
└── tsconfig.json
```

This keeps the existing structure but adds Cloudflare Workers support and better organization.
