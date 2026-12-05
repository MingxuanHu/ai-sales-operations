# AI Sales Operations

A portfolio project for B2B wholesalers to manage customers, products, sales orders, and discount approvals across organisations.

> See the [project roadmap](docs/planning/roadmap.md) for milestone progress and upcoming work.

## Try the live demo

**[Launch the public demo ↗](https://d3finwpuxpr8bj.cloudfront.net)**

Create an account to open a sample wholesale organisation with synthetic customers, products, and orders. If you already have an account, sign in and choose **Create demo organisation** to start with fresh sample data.

## Product

- **Manage sales** by maintaining customer and product records, creating orders, and tracking fulfilled sales in the dashboard.
- **Review discounts** when orders exceed the approval threshold and require a manager's decision.
- **Planned AI copilot** for asking questions about sales, finding answers backed by policy citations, and proposing follow-up tasks for human review.

All demo data is synthetic. No payments, inventory fulfilment system, or customer billing are included in the initial scope.

## Technology

React · TypeScript · Vite · NestJS · PostgreSQL · Prisma · Amazon Cognito · AWS Lambda · S3/CloudFront · Neon · LLM APIs

## AI-assisted software delivery

I build this project with help from coding agents. I review their changes and check results before a PR is opened, and I decide whether to merge. Required CI checks run on each PR, and merging into protected `main` deploys the public demo automatically. I’ve postponed advisory AI PR review while I look for a suitable AI reviewer.

[Agent instructions](AGENTS.md) · [Delivery workflow](docs/engineering/delivery.md)

## Getting started

Use the [local development guide](docs/engineering/local-development.md) to run the web app and API and check your setup.

[Documentation index](docs/README.md) · [Architecture](docs/architecture/system.md)

## License

[MIT](LICENSE) — permissive reuse with no warranty.
