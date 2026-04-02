# Claude Code Support System

**Autonomous customer support powered by Claude Code, Gmail, Google Sheets, and Telegram.**

A fully autonomous support ticket pipeline that reads customer submissions from Gmail, triages and fixes bugs, drafts response emails, logs everything to a Google Sheet, and notifies you via Telegram - all triggered by a single slash command.

## How It Works

```
Customer submits form
        |
        v
  Google Form --> Gmail (auto-forwarded)
        |
        v
  /support-check (Claude Code skill)
        |
        +---> Search Gmail for unread [Support] tickets
        +---> Read & categorize each ticket (CRITICAL/HIGH/MEDIUM/LOW)
        +---> AUTO-FIX: Read code, fix bug, commit, push
        |     ESCALATE: Flag for human review
        |     FEATURE REQUEST: Log to vault
        +---> Draft response email in Gmail
        +---> Log ticket to Google Sheet (via Apps Script webhook)
        +---> Post summary to Telegram
```

## What's Included

| File | Description |
|------|-------------|
| `support-check.md` | The Claude Code slash command skill - drop into `.claude/commands/` |
| `apps-script.js` | Google Apps Script webhook code for Sheet logging |
| `setup-guide.md` | Step-by-step setup instructions |
| `README.md` | This file |

## Quick Start

### 1. Google Form
Create a feedback form with fields: email, feedback type, platform area, description, device/browser. Set up email notifications to forward submissions to your inbox.

### 2. Gmail
Submissions arrive as emails. The skill searches for them by subject prefix (e.g., `[Support]`).

### 3. Google Sheet + Apps Script
Create a Google Sheet with a "Tickets" tab and deploy the included Apps Script as a web app. This gives you a webhook URL that the skill POSTs to after processing each ticket.

### 4. Install the Skill
Copy `support-check.md` to your `.claude/commands/` directory. Update the placeholder values:
- `YOUR_WEBHOOK_URL` - your Google Apps Script web app URL
- `YOUR_CHAT_ID` - your Telegram chat ID
- Email signatures and form IDs

### 5. Run It
```bash
/support-check
```

Or set up continuous monitoring:
```bash
/loop 10m /support-check
```

## Features

- **Auto-triage**: Categorizes tickets by severity (CRITICAL, HIGH, MEDIUM, LOW)
- **Auto-fix**: For MEDIUM/LOW bugs, reads the codebase, implements fixes, commits, and pushes
- **Smart escalation**: CRITICAL/HIGH issues or sensitive areas (auth, payments, DB schemas) get flagged for human review
- **Email drafts**: Creates personalized response drafts in Gmail (ready to send with one click)
- **Sheet logging**: Every ticket logged with date, ID, name, type, priority, status, resolution, commit hash, and draft link
- **Telegram notifications**: Real-time alerts with ticket summaries and draft links
- **Feature request tracking**: Logs feature requests to an Obsidian vault (or any markdown file)

## Technical Notes

- **Gmail MCP** can create drafts but not send emails directly. The skill creates drafts and includes compose links in Telegram notifications so you can send with one click.
- **curl does NOT work** with Google Apps Script webhooks (302 redirects convert POST to GET). The skill uses PowerShell `Invoke-RestMethod` on Windows. On macOS/Linux, use `wget --post-data` or a small script.
- **Idempotency**: The skill searches for `is:unread` tickets only. Once you read them in Gmail, they won't be reprocessed.

## Customization

The skill is a markdown file - edit it to match your setup:
- Change priority rules and escalation criteria
- Adjust the email signature and tone
- Add or remove notification channels
- Modify the Google Sheet columns
- Change the auto-fix behavior (e.g., require approval for all fixes)

## Requirements

- [Claude Code](https://claude.ai/claude-code) CLI
- Gmail MCP integration (for reading/drafting emails)
- Telegram MCP plugin (for notifications) - optional, can be replaced with Discord or Slack
- Google Sheet + Apps Script (for ticket logging)
- A Google Form or any system that sends support emails

## License

MIT - Use it however you want. Built by [AetherWave Studio](https://aetherwavestudio.com).
