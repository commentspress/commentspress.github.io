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
      "commentText": "Does this work on a static site? Mine is built with Jekyll.",
      "parentId": null,
      "displayName": "Ana",
      "created_at": "2026-12-30 02:25:07",
      "children": [
        {
          "id": "7cd69048c8972aa8092c59ee1c676f12",
          "commentText": "Yes, it is one script tag. I use it on Hugo.",
          "parentId": "e32c0f871cd64af781255620225db945",
          "displayName": "Ben",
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

Add `parentId` to make it a reply. Where guests may comment, leave out the token and send `name` and `email` with the `body`.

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
| `POST /comments/{id}/flag` | Signed in | `type` is `spam` or `offensive`, with an optional `message` |
| `GET /moderation/queue` | Moderator | Comments that are not approved |
| `GET /moderation/flagged` | Moderator | Reported comments |
| `POST /comments/{id}/approve` | Moderator | Shows a comment |
| `POST /comments/{id}/reject` | Moderator | Hides a comment |
| `POST /moderation/bulk` | Moderator | `ids` and an `action`, `approve` or `reject` |
| `POST /contact` | Anyone | Sends a [contact message](chat.md) |

Your own install has a page at `/docs/` where you can try each request. Sign in first.

## Errors and limits

Errors have a code for your program and a message for people:

```json
{ "error": { "code": "unauthorized", "message": "Authentication required." } }
```

One address can send 60 changes a minute. After that the answer is `429` until the minute is over. The headers `X-RateLimit-Limit` and `X-RateLimit-Remaining` show where you are.

The source has small examples in [React](https://github.com/funktechno/CommentsPress/tree/main/examples/react) and [Vue](https://github.com/funktechno/CommentsPress/tree/main/examples/vue).
