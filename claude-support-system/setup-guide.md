# Setup Guide - Claude Code Support System

## Prerequisites

- [Claude Code](https://claude.ai/claude-code) installed
- Gmail MCP integration enabled in Claude Code
- Telegram MCP plugin (optional - can substitute Discord, Slack, or skip notifications)
- A Google account (for Forms + Sheets)

## Step 1: Create the Google Form

Create a Google Form with these fields:

1. **Your email address** (short answer, required)
2. **What type of feedback is this?** (multiple choice: Bug report, Feature request, General feedback)
3. **Which part of the platform does this relate to?** (multiple choice - customize to your app)
4. **Tell us what happened** (paragraph, required)
5. **Device and browser** (short answer)

### Set up email forwarding

Option A - **Apps Script auto-forward (recommended)**:
1. In the Form editor, go to the three-dot menu > Script editor
2. Add a script that emails form responses to your inbox with a subject prefix like `[Support]`
3. Set a form submit trigger

Option B - **Google Form email notifications**:
1. In the Form Responses tab, click the three-dot menu > Get email notifications
2. This sends basic notifications but with limited data

## Step 2: Create the Google Sheet

1. Go to [sheets.new](https://sheets.new)
2. Name it: **Support Tracker** (or whatever you prefer)
3. Rename the first tab to: **Tickets**
4. Add these headers in Row 1:

| A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|
| Date | Ticket ID | Name | Email | Type | Area | Priority | Status | Resolution | Commit | Draft Link |

5. Bold the header row and freeze it (View > Freeze > 1 row)

## Step 3: Deploy the Apps Script Webhook

1. In the Google Sheet, go to **Extensions > Apps Script**
2. Delete any existing code in `Code.gs`
3. Paste the contents of `apps-script.js` from this package
4. Click the **Run** button next to `testWrite` to verify it works (you'll need to authorize it)
5. Check that a test row appeared in your sheet, then delete it
6. Click **Deploy > New deployment**
7. Type: **Web app**
8. Execute as: **Me**
9. Who has access: **Anyone**
10. Click **Deploy** and **copy the webhook URL**

The URL looks like: `https://script.google.com/macros/s/XXXXX.../exec`

## Step 4: Install the Skill

1. Copy `support-check.md` to your Claude Code commands directory:
   ```
   # Windows
   copy support-check.md %USERPROFILE%\.claude\commands\support-check.md

   # macOS/Linux
   cp support-check.md ~/.claude/commands/support-check.md
   ```

2. Edit the file and replace all placeholders:
   - `YOUR_WEBHOOK_URL` - the Apps Script URL from Step 3
   - `YOUR_CHAT_ID` - your Telegram chat ID (get it from @userinfobot on Telegram)
   - `[Support]` - your email subject prefix
   - `"Feedback"` - your form notification subject keyword
   - Update the email signature at the bottom

## Step 5: Test It

1. Submit a test ticket through your Google Form
2. Wait for the email to arrive in Gmail
3. Run: `/support-check`
4. Verify:
   - The ticket was read from Gmail
   - A draft response was created
   - A row was added to your Google Sheet
   - A notification was posted to Telegram

## Step 6: Continuous Monitoring (Optional)

Set up a polling loop to check for tickets every 10 minutes:

```
/loop 10m /support-check
```

## Troubleshooting

### Google Sheet webhook returns error
- Make sure the tab is named exactly **Tickets** (case-sensitive)
- Redeploy the Apps Script if you changed the code (Deploy > Manage deployments > Edit > New version)

### curl doesn't work with the webhook
This is a known issue. Google Apps Script returns a 302 redirect, and curl converts POST to GET on redirect. Use PowerShell on Windows or `wget --post-data` on Linux/macOS instead.

### Tickets are being reprocessed
The skill searches for `is:unread` emails. Mark tickets as read in Gmail after processing, or the skill will pick them up again.

### Gmail MCP can't send emails
This is a Gmail MCP limitation - it can only create drafts. The skill creates drafts and sends you the compose link so you can review and send with one click.
