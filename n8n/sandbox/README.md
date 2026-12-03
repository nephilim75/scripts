# 🧪 n8n Sandbox

[🏠 Overview](../../) → [🔗 n8n](../) → Sandbox

[![Blog](https://img.shields.io/badge/Blog-pc--fee.com-FE5200?style=for-the-badge)](https://pc-fee.com/blog/) [![Docs](https://img.shields.io/badge/Docs-n8n%20Sandbox-EA4B71?style=for-the-badge)](https://github.com/n8n-io/n8n-sandbox-service/blob/main/docs/README.md) [![GitHub](https://img.shields.io/badge/GitHub-n8n--sandbox--service-181717?style=for-the-badge&logo=github)](https://github.com/n8n-io/n8n-sandbox-service) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](../../LICENSE)

Scripts for the self-hosted [n8n Sandbox Service](https://github.com/n8n-io/n8n-sandbox-service) (isolated code execution for n8n) via Docker Compose, with no publicly bound ports. n8n reaches it either directly on the same host through the shared `shared_proxy` network (`http://sandbox-api:8080`, no domain needed) or through a domain behind [Nginx Proxy Manager](https://nginxproxymanager.com/). The privileged runner is kept in a stack-internal network of its own.

---

## 📂 Structure

| Folder | Description |
|--------|-------------|
| [install](install/README.md) | n8n Sandbox installation script |
| [uninstall](uninstall/README.md) | n8n Sandbox removal script |
| [update](update/README.md) | n8n Sandbox update script |

---

## 🔗 References

- [n8n Sandbox Service (GitHub)](https://github.com/n8n-io/n8n-sandbox-service)
- [Blog](https://pc-fee.com/blog)

---

## License

This project is licensed under the MIT License — see the [LICENSE](../../LICENSE) file in the repository root.

<sub>The scripts in this folder were researched, written and iteratively revised at pc-fee.com with the help of AI models, and reviewed by a human before publication. All technical statements were checked against the official project documentation and source code. Please verify for yourself before using them in production.</sub>

<sub>[← Back to the overview](../)</sub>
