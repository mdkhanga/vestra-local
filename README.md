<div align="center">

# Vestra

**Open source, local-first financial planning**

**[vestrai.app](https://vestrai.app)** | **[Contributing](CONTRIBUTING.md)** | **[License](LICENSE)**

[![Shield: License AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-orange.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Shield: Status early development](https://img.shields.io/badge/status-early%20development-lightgrey.svg)](#status)

</div>

I built **Vestra** as a SaaS, and it's online at **[vestrai.app](https://vestrai.app)**. This repository is its open source **desktop and mobile** version. It does the same analysis, but it runs entirely on your own device, and you bring your own AI key.

## What is Vestra?

Most people who manage their own money want an honest answer to one question: *am I going to be okay?* Will my savings last through retirement? Am I taking more risk than I realise? Am I paying more in fees than I should?

Vestra is a financial planning app that helps you answer those questions with real analysis of your own numbers:

- **A consolidated picture of your finances.** Your investments, savings, debts, income and expenses in one place.
- **Are you on track?** How likely you are to reach your goals, starting with retirement, from Monte Carlo simulations of many possible market futures.
- **How healthy is your portfolio?** Diversification, risk, fund overlap, fees, and how you compare with the market.
- **Ask anything.** Plain-language questions about your finances, answered by an AI assistant grounded in your own data, using the AI provider you choose.

**Your data stays on your device.** There's no account, no sign-up and no telemetry. Your financial data is stored in a single file on your computer. The app goes online for only two things: market prices, and the AI provider you configure. You can switch off each one, and with a local model ([Ollama](https://ollama.com)) the assistant works fully offline.

## Who is it for?

Vestra is for you if you:

- 💼 manage your own savings and investments, and want to understand them rather than hand them off
- 🎯 are planning for the long term, such as retirement or financial independence, not day trading
- 🔒 care where your financial data goes, and prefer it to stay on your own machine
- 🔑 would rather use your own AI key (or a local model) than have a company sit between you and the model
- 📊 want real analysis (risk, diversification, fees, projections) and not just a dashboard of balances
- 🧰 are comfortable entering your own numbers and setting things up yourself
- 🆓 like open source software you can read, verify and build yourself

Vestra is **not** a budgeting app, a trading platform, an account aggregator or a licensed financial advisor.

## Status

Vestra desktop is in **early development**. There's nothing to install yet. The first release targets macOS (Apple Silicon), with Windows, Linux and mobile to follow. To use Vestra today, try the SaaS at [vestrai.app](https://vestrai.app).

## Contributing

Contributions will be welcome once the first release is out. Please read [CONTRIBUTING.md](CONTRIBUTING.md): a signed [Contributor License Agreement](CLA.md) is required before a pull request can be merged.

## License

Vestra is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE).

*Vestra is a financial modelling and education tool. It is not a registered investment advisor and does not recommend specific securities, funds or financial products.*
