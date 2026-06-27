# figma-mcp-bridge-exploration-20260626

This repo is a learning experiment by Steven Li based on [gethopp/figma-mcp-bridge](https://github.com/gethopp/figma-mcp-bridge).

It is not affiliated with the original project. It records one day's experiment with the codebase.

## What's different from upstream

- **server/src/leader.ts** – Added a sanitization block that flattens the `gradientTransform` parameter from a 2x3 nested array to a flat 6-element array before validation. This runs inside the existing `handleRPC` method, right before `validateRpc` is called. The change is ~10 lines.
- **server/tests/gradientTransform.test.ts** – New test file with two cases: one verifies that the schema accepts a flat 6-element array (no error), and one verifies that it rejects the old nested 2x3 array (error contains "items"). This ensures the schema behavior is correct after the fix.
- Total files changed: 2 (1 modified, 1 added). Rough delta: +45 LOC, -0 LOC.

## Status

This repo is not maintained. Issues filed here will not be addressed. If you want the maintained version of the project, use [the upstream repo](https://github.com/gethopp/figma-mcp-bridge).

If something here is useful, port it upstream yourself or open an issue on the upstream repo with a link to this work.

The original project workflow files are stored in `UPSTREAM_WORKFLOWS_DISABLED/` for reference. They are not active in this snapshot.

## License

No upstream license file was detected.

## Upstream attribution

Original project: gethopp/figma-mcp-bridge
Upstream commit at fork time: 172663c3495a199eabd60c81e1628ad7c88802d7
