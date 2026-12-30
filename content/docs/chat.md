---
title: Contact form and chat
weight: 60
description: Receive messages from visitors, and answer common questions automatically.
---

## Contact form

CommentsPress receives the messages. The form is your own, so it looks like the rest of your site:

```html
<form id="contact">
  <label>Email <input name="email" type="email" required></label>
  <label>Subject <input name="subject"></label>
  <label>Message <textarea name="message" required></textarea></label>
  <input name="website" hidden>
  <button>Send</button>
</form>
<script>
document.getElementById('contact').addEventListener('submit', async (event) => {
  event.preventDefault();
  const answer = await fetch('https://comments.example.com/api/v1/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Client-Slug': 'default' },
    body: JSON.stringify(Object.fromEntries(new FormData(event.target))),
  });
  event.target.append(answer.ok
    ? 'Thank you, we have your message.'
    : 'That did not work. Please try again.');
});
</script>
```

The hidden `website` field catches bots. A message that fills it in is thrown away.

Messages are listed under **Messages**. They are also emailed to the addresses under **Settings**, **Send contact messages and new comments to**, once [email is set up](accounts.md#email).

## Chat

Add `data-widget="chat"` to show a chat box instead of comments:

```html
<div id="commentspress-chat"></div>
<script src="https://comments.example.com/public/embed.js"
        data-client="default" data-widget="chat"></script>
```

![A chat: a visitor asks about opening hours and prices and gets an answer to both](chat.png)

Chats are listed under **Chats**. Open one to answer, and the visitor sees your reply within a few seconds.

## Automatic answers

Without further settings, every message waits for a person. To answer some by keyword, open **Settings**, then **All stored settings**, and add these:

| Setting | Example |
| --- | --- |
| `chatbotMode` | `keyword` |
| `chatbotRules` | `hours\|open=We are open from 9 to 5, Monday to Friday.` |
| `chatbotFallback` | `Thanks. Someone will answer here soon.` |
| `chatbotGreeting` | `Hello! Ask us anything.` |

Each rule is a line of its own: the words to look for, separated by `|`, then `=` and the answer. The first rule that matches is used.

To let your own program answer, set `chatbotMode` to `webhook` and `chatbotWebhook` to its address. It receives the message as JSON and returns `{"reply": "..."}`.
