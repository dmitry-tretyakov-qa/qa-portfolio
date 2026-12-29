## 🧪 QA Portfolio · Dmitry Tretyakov

[![Checkout regression](https://github.com/dmitry-tretyakov-qa/qa-portfolio/actions/workflows/qa.yml/badge.svg)](https://github.com/dmitry-tretyakov-qa/qa-portfolio/actions/workflows/qa.yml)　[Profile](https://github.com/dmitry-tretyakov-qa) · [Telegram](https://t.me/tretyakovdima)

[![Allure report · API and bot test results](https://dmitry-tretyakov-qa.github.io/qa-portfolio/summary.svg)](https://dmitry-tretyakov-qa.github.io/qa-portfolio/)

[**Open interactive Allure report ↗**](https://dmitry-tretyakov-qa.github.io/qa-portfolio/)

### From a checkout bug to 26 regression tests

In [BUG-01](01-test-documentation/bug-reports.md), entering `sale20` instead of `SALE20` caused a 500 response and left the checkout spinner running.

For this demo, both codes should reduce a ₽1,000 order to ₽800. Removing case normalization broke three tests, including a bot retry after a typo.

| Suite | Coverage |
| --- | --- |
| [22 API tests](04-automation/api.test.mjs) | Case, whitespace, rounding, amount limits, malformed JSON and routing |
| [4 Telegram bot tests](04-automation/bot.test.mjs) | Retry, cancellation, chat isolation and unsupported updates |

### Run locally

From the repository root with Node.js 24+ installed

```sh
node --test 04-automation/*.test.mjs
```

The [checkout handler](04-automation/checkout.mjs) runs in memory. The [bot](04-automation/bot.mjs) converts mock Telegram updates into reply payloads. No network calls, packages or tokens are required.

**Manual follow-up** · On mobile, simulate a 500 response in Charles Proxy. Check that the spinner stops and the customer can retry without losing the cart or creating a duplicate order.

### hh-assistant · Manual QA vacancy screening

I adapted [Ollegro’s hh-assistant](https://github.com/Ollegro/hh-assistant) for my job search. The daily view combines hh.ru and Habr Career listings, separates roles that need manual review and tracks responses in SQLite. I review each application before sending it.

**What I tested** · A high keyword score could put automation roles alongside manual QA jobs. I added a role filter and checked that it takes priority over the score.

| Regression case | Expected result |
| --- | --- |
| Manual QA, QA Lead, Senior QA and QA Automation all score 99/100 | Only Manual QA appears in the daily shortlist |
| Three sent events for two vacancies, one invitation | Two applications and a 50% invitation rate |

[View both Python tests](05-hh-assistant/test_daily.py) · Passed locally against my customized build using an in-memory SQLite database. The tests require that build’s `hhassist.daily` module. This portfolio contains the tests only.

### qa-lab · Локальная QA-лаборатория с AI-помощником

[**Открыть репозиторий qa-lab ↗**](https://github.com/dmitry-tretyakov-qa/qa-lab)

Локальная песочница на macOS для автоматизации рутинных задач QA: генерация автотестов по спецификациям, разбор логов падений `pytest`, а также smoke-тесты REST API и PostgreSQL (`SELECT 1;`) в Docker.

**Стек** · Python 3.12, `pytest`, `httpx`, `psycopg`, PostgreSQL 16, Docker (OrbStack), Ruff, OpenAI API / Ollama.

### 📂 Test artifacts

- [Web & mobile checklist](01-test-documentation/checklist-ecommerce.md) · Authentication, catalog and cart
- [Bug reports](01-test-documentation/bug-reports.md) · Reproduction steps and logs
- [Postman collection](02-api-testing-postman/collection-sample.json) · Catalog status, latency and response data. Set `base_url` to a compatible service.
- [PostgreSQL queries](03-sql-queries/queries.sql) · Missing items, total mismatches and cancellations. The totals check assumes item prices include discounts.
