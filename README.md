## 🧪 QA Portfolio · Dmitry Tretyakov

[![Checkout regression](https://github.com/dmitry-tretyakov-qa/qa-portfolio/actions/workflows/qa.yml/badge.svg)](https://github.com/dmitry-tretyakov-qa/qa-portfolio/actions/workflows/qa.yml)　[Profile](https://github.com/dmitry-tretyakov-qa) · [Telegram](https://t.me/tretyakovdima)

### From a checkout bug to 26 regression tests

In [BUG-01](01-test-documentation/bug-reports.md), entering `sale20` instead of `SALE20` caused a 500 response and left the checkout spinner running.

For this demo, both codes should reduce a ₽1,000 order to ₽800. Removing case normalization broke three tests, including a bot retry after a typo.

| Suite | Coverage |
| --- | --- |
| [22 API tests](04-automation/api.test.mjs) | Case, whitespace, rounding, amount limits, malformed JSON and routing |
| [4 Telegram bot tests](04-automation/bot.test.mjs) | Retry, cancellation, chat isolation and unsupported updates |

### 📊 Allure report

[Open the latest runs](https://github.com/dmitry-tretyakov-qa/qa-portfolio/actions/workflows/qa.yml) → select a completed run → **Artifacts** → **Allure-Report**.

Sign in to GitHub, unzip the download and open `index.html` in a browser. In **Suites**, choose **Checkout API** or **Telegram bot** to inspect individual results. Each run keeps its report for 30 days.

### Run locally

From the repository root with Node.js 24+ installed

```sh
node --test 04-automation/*.test.mjs
```

The [checkout handler](04-automation/checkout.mjs) runs in memory. The [bot](04-automation/bot.mjs) converts mock Telegram updates into reply payloads. No network calls, packages or tokens are required.

**Manual follow-up** · On mobile, simulate a 500 response in Charles Proxy. Check that the spinner stops and the customer can retry without losing the cart or creating a duplicate order.

### 📂 Test artifacts

- [Web & mobile checklist](01-test-documentation/checklist-ecommerce.md) · Authentication, catalog and cart
- [Bug reports](01-test-documentation/bug-reports.md) · Reproduction steps and logs
- [Postman collection](02-api-testing-postman/collection-sample.json) · Catalog status, latency and response data. Set `base_url` to a compatible service.
- [PostgreSQL queries](03-sql-queries/queries.sql) · Missing items, total mismatches and cancellations. The totals check assumes item prices include discounts.
