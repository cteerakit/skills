---
name: cloud-service-clis
description: Use this machine's GitHub, Cloudflare, and Infisical CLIs for repository operations, Cloudflare resources, and running commands with project secrets.
---

# Cloud service CLIs

- Use `gh` for GitHub repositories, issues, and pull requests. Check the repository remote or pass `--repo OWNER/REPO` when working outside the checkout.
- Use `cf` for Cloudflare account and resource operations. Default to the **Personal** account unless the user or project specifies another account. Resolve the target account and zone from project configuration or `cf accounts list` before making changes. Use the project's pinned Wrangler for workflows that already use it.
- Use `infisical run -- <command>` from the project directory when a command needs secrets. Select the project's intended environment and secret path when needed. Keep secret values out of terminal output, logs, chat, and files.
- Ask before deleting resources, deploying, or changing DNS if the user has not already authorized that action.
