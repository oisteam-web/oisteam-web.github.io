# OIS Centralized Hub — backlog

Ideas saved for later. Nothing here is built yet.

## Email templates: "Compose in Gmail" button (Option 1)

**Status:** on hold. Revisit when the team asks.

**Goal:** after generating an email, open a Gmail draft with as much filled in
as possible.

**Planned behaviour:**
1. After **Generate email**, a **Compose in Gmail** button appears next to the
   copy buttons.
2. Clicking it copies the formatted email body (HTML + plain text) to the
   clipboard, using the existing `copyHtmlAndText()` helper.
3. It opens a Gmail compose window in a new tab, with To, CC and Subject
   prefilled:
   `https://mail.google.com/mail/?view=cm&fs=1&to=…&cc=…&su=…`
   (`authuser=` can pick the trustarc.com account for people signed into
   several Google accounts).
4. A short message tells the user to click into the body and press
   **Ctrl/Cmd+V**. The email pastes in with its formatting.

**Applies to:** all email templates (Platform Support, For Quality Check,
IT Helpdesk), via the shared `buildEmailTemplate()` shell in `js/07-app.js`.
Templates with "Send to" and "Copy" (`sendTo` / `copyTo`) fill To and CC.

**Why not put the body in the link:** Gmail compose links only take plain
text, so bold text, links and lists would be lost, and long emails can go
over URL length limits.

**Alternatives considered:**
- **Option 2:** put the plain-text body in the Gmail link. Loses formatting,
  and long emails may be cut off.
- **Option 3:** a Google Apps Script that saves a fully formatted draft
  straight into Gmail Drafts. Fully automatic, but it needs someone to own the
  script, each user to grant Gmail permission once, and the email content
  passes through the script.
