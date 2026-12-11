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

Start by running the existing Prisma migrations, in order, against an empty test schema in DEV DSQL. Record any rejected statements or deployment tooling errors. If required, adapt the deployment path and rerun it from an empty schema. Verify tables, uniqueness, foreign keys and checks. Wait for any asynchronous index builds and constraint validations to succeed before declaring the schema ready. Verify that rerunning the release after an interrupted migration completes safely.

Then run the application locally against DEV DSQL. Review all transactions for DSQL snapshot isolation and optimistic conflicts. Preserve tenant authorization, idempotency and atomic writes. Record the DSQL transaction and testing rules in `AGENTS.md`.

Run the full `pnpm check` with its existing Docker PostgreSQL checks. Add an explicit DEV DSQL test entry point that verifies the connection target before creating isolated synthetic fixtures. Run the full set of API business integration cases against DEV DSQL. Keep the Docker-specific checks and add DSQL coverage for IAM runtime permissions and connection failures. Verify concurrent creation, duplicate requests, concurrent approvals, authorization changes during writes, and rollback after an intermediate write. Record the commands, results and DEV target. Keep this phase local through developer review.

Test the current demo-organisation deletion on DEV with data at the supported business limits, including 250 orders with up to 25 lines each. If deletion exceeds DSQL's transaction mutation limit, implement a durable deletion state that blocks new writes to the organisation. Delete dependent rows in foreign-key order using transactions below the limit, and remove the organisation only after cleanup finishes. A failed or interrupted batch must leave the organisation marked for deletion so an authorized retry can resume cleanup. Verify completion after an interruption, no orphaned rows, no cross-tenant changes, and rejection of concurrent writes while deletion is in progress.

### 2. Copy Neon demo data once and cut over to Aurora DSQL

[Issue #80](https://github.com/MingxuanHu/ai-sales-operations/issues/80)

Depends on the passing DEV checks and developer authorization for the demo deployment. Keep the existing Neon-backed demo and deploy a separate Demo DSQL environment with its own API deployment, runtime configuration and DSQL cluster. Verify the schema and confirm that the release migration step and Lambda runtime both target Demo DSQL and authenticate with their respective roles. Verify that the packaged API reconnects after its database connection is closed and can establish a new connection with a fresh IAM token.

Pause demo writes and let in-flight writes finish. Run one migration script to copy all application data from Neon in foreign-key order, with bounded batches and original IDs preserved. Compare table row counts, key relationships and order totals before changing the API's database target.

Keep automatic releases from changing either environment during cutover. With writes still paused, verify sign-in and a tenant-scoped read with an existing migrated test identity through the new API. If the checks fail, restore access to the existing Neon-backed demo. Once checks pass, route all public demo traffic and writes to Demo DSQL together, then run a synthetic order smoke test. Retain the old demo through cutover acceptance. After public writes begin, the two databases can diverge. Any later switch back requires a separate decision on how to handle writes made on DSQL.
