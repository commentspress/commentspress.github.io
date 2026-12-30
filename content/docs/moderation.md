---
title: Moderation
weight: 40
description: Approving comments, dealing with spam and reports, and closing a page.
---

## Approving comments

New comments wait under **Comments** until someone looks at them. Whether readers see them before that is up to you:

- With **Hide new comments until someone approves them** on, a comment appears only once it is approved.
- With it off, comments appear straight away. You can still go through the list and reject the ones you do not want.

![Comments to review, each with approve, reject and delete buttons](review.png)

**Reject** hides a comment from readers. **Delete** removes it from the list as well.

## Spam

Every new comment gets a score. At 3 points it is held back until you approve it, even on a site where comments appear straight away.

| In the comment | Points |
| --- | --- |
| Each link after the second | 2 |
| Each word or phrase you have banned | 3 |
| Mostly capital letters | 2 |

To ban words, open **Settings**, then **All stored settings**, and add a setting named `bannedWords` with the words separated by commas. `spamThreshold` changes the number of points. Both apply to every site.

## Reported comments

Comments reported as spam or offensive are listed under **Flagged**, with the reason if there is one.

![A comment reported as spam, with approve, reject and delete buttons](flagged.png)

Signed-in readers have a **report** link under each comment. Approving, rejecting or deleting the comment settles its reports.

## Closing a page

Under **Pages**, tick **Lock comments** next to a page and save. The comments stay, but nobody can add one. You can also add a page there before it has any comments, to close it from the start.

## Email about new comments

To hear about comments that are waiting, [set up email](accounts.md#email) and add a stored setting named `notifyModerators` with the value `true`. Admins and the site's moderators then get a message for each one that is held.
