# M08 - 01 — Aurora DSQL validation and demo migration

**Goal:** Validate the current application against Aurora DSQL in DEV, then migrate the public demo from Neon using the verified code and schema.

## Scope and acceptance

- In scope: Prisma schema deployment, transaction compatibility, the complete API integration suite against DEV DSQL, and a one-time demo data copy and cutover.
- Out of scope: vector storage, reverse data migration and continuous replication.
- Acceptance evidence: a clean schema deployment, a passing DEV DSQL integration run and a verified demo data copy and smoke test.

## Issues / PRs

[GitHub milestone](https://github.com/MingxuanHu/ai-sales-operations/milestone/8)

### 1. Validate Prisma schema and application transactions on DEV Aurora DSQL

[Issue #79](https://github.com/MingxuanHu/ai-sales-operations/issues/79)

Start by running the existing Prisma migrations, in order, against an empty test schema in DEV DSQL. Record any rejected statements or deployment tooling errors. If required, adapt the deployment path and rerun it from an empty schema. Verify tables, indexes, uniqueness, foreign keys and checks.

Then run the application locally against DEV DSQL. Review all transactions for DSQL snapshot isolation and optimistic conflicts. Preserve tenant authorization, idempotency and atomic writes. Record the DSQL transaction and testing rules in `AGENTS.md`.

Run `pnpm check` and the complete `pnpm integration-tests` suite locally with DEV DSQL as the database, using isolated synthetic fixtures. Cover concurrent creation, duplicate requests, concurrent approvals, authorization changes during writes, and rollback after an intermediate write. Record the commands, results and DEV target. Keep this phase local through developer review.

### 2. Copy Neon demo data once and cut over to Aurora DSQL

[Issue #80](https://github.com/MingxuanHu/ai-sales-operations/issues/80)

Depends on the passing DEV checks and developer authorization for the demo deployment. Provision a separate demo DSQL cluster and deploy the verified schema. Pause demo writes, run one migration script to copy all application data from Neon, and compare table row counts, key relationships, and order totals before changing the API's database target.

Verify demo sign-in, a tenant-scoped read and a synthetic order write after cutover. Retain Neon and the previous connection configuration through cutover acceptance.
