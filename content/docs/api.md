---
title: API
weight: 70
description: Read and post comments as JSON, with answers from the demo.
---

Everything the comment box does goes through a JSON API at `/api/v1`. Use it to build your own comment section or to connect another program. The examples below use the [demo](demo.md), so you can run them as they are.

## Reading comments

```bash
curl "http://commentspress.atwebpages.com/api/v1/pages/example-article/comments?per_page=1"
```

```json
{
  "data": [
    {
      "id": "e32c0f871cd64af781255620225db945",
      "body": "Does this work on a static site? Mine is built with Jekyll.",
      "parent_id": null,
      "display_name": "Ana",
      "created_at": "2026-12-30 02:25:07",
      "children": [
        {
          "id": "7cd69048c8972aa8092c59ee1c676f12",
          "body": "Yes, it is one script tag. I use it on Hugo.",
          "parent_id": "e32c0f871cd64af781255620225db945",
          "display_name": "Ben",
          "created_at": "2026-12-30 02:45:07"
        }
      ]
    }
  ],
  "meta": { "total": 3, "page": 1, "per_page": 1, "total_pages": 3 }
}
```

This is shortened: comments also have `updated_at`, and there is a `page_info` object with the settings of the page.

`total` counts comments without their replies. Add `page`, `sort=newest`, or `max_depth` to change what comes back.

If the name of a page has a slash in it, use `/api/v1/pages/comments?slug=/blog/my-post/` instead.

## Signing in

```bash
curl http://commentspress.atwebpages.com/api/v1/auth/login \
    -H 'Content-Type: application/json' \
    -d '{"email": "test@me.com", "password": "Demo1234!"}'
```

The answer has an `access_token` that works for an hour and a `refresh_token` to get the next one from `/api/v1/auth/refresh`. Send the access token with every request that needs an account:

```bash
curl http://commentspress.atwebpages.com/api/v1/pages/example-article/comments \
    -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' \
    -d '{"body": "Posted through the API."}'
```

Add `parent_id` to make it a reply. Where guests may comment, leave out the token and send `name` and `email` with the `body`.

## Choosing the site

With more than one site, say which one you mean with the header `X-Client-Slug` and its short name, or `X-Client-Key` and its API key. Both are on the **Sites** page. Without either, the site is found from the address of the page making the request, and otherwise it is `default`.

A browser may only read the answers from the addresses listed under **Websites that may use it**.

## Requests

| Request | Who | What it does |
| --- | --- | --- |
| `POST /auth/register` | Anyone | Creates an account |
| `POST /auth/login` | Anyone | Signs in |
| `POST /auth/refresh` | Anyone | Exchanges a refresh token |
| `GET /me` | Signed in | The current account |
| `GET /pages/{slug}/comments` | Anyone | Lists comments |
| `POST /pages/{slug}/comments` | Signed in or guest | Adds a comment |
| `PATCH /comments/{id}` | Its author | Changes the `body` |
| `DELETE /comments/{id}` | Its author or a moderator | Deletes it |
| `POST /comments/{id}/vote` | Signed in | `value` is 1, 0 or -1 |
| `POST /comments/{id}/flag` | Signed in | `type` is `spam` or `offensive`, with an optional `message` of up to 255 characters |
| `GET /moderation/queue` | Moderator | Comments that are not approved |
| `GET /moderation/flagged` | Moderator | Reported comments |
| `POST /comments/{id}/approve` | Moderator | Shows a comment |
| `POST /comments/{id}/reject` | Moderator | Hides a comment |
| `POST /moderation/bulk` | Moderator | `ids` and an `action`, `approve` or `reject` |
| `POST /contact` | Anyone | Sends a [contact message](chat.md) |

Your own install has a page at `/docs/` where you can try each request. Sign in first.
You can turn that page off in **Settings**, under **API documentation**. The API keeps working.

## Errors and limits

Errors have a code for your program and a message for people:

```json
{ "error": { "code": "unauthorized", "message": "Authentication required." } }
```

One address can read 600 times and send 60 changes a minute. Guest comments, new accounts, contact messages and chats have lower limits. An admin can change all of them under **Settings**, **Limits**.

Over the limit the answer is `429`, and `Retry-After` says how many seconds to wait. The headers `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` show where you are.

On a site that asks for confirmed email addresses, a new account gets a `403` with the code `email_unconfirmed` until it has confirmed its own. `POST /api/v1/auth/confirmation` with the account's token sends the email again.

For visitors who are not signed in, the list of comments has an `ETag`. Send it back in `If-None-Match`, and the answer is an empty `304` when nothing has changed. Browsers do this themselves.

For ready-made components, see [React](react.md) and [Vue](vue.md).
