# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Route every tunnel-configuration change through `updateCloudflareIngress` (`startos/init/reconcileIngress.ts`).** Cloudflare's `PUT` replaces the whole configuration, so an ingress array built from the store alone deletes the user's dashboard-managed routes.
- **Keep route-address subscriptions in the init handler and snapshot reads in actions.** Watch stable route targets; exclude resolved origins and repair flags so reconciliation's own writes cannot retrigger it.
- **Never put a zone's API token in an action result, a task reason, or a log line.** It is decoded from `cert.pem` into the store and `zone-<zone-id>.pem`.
