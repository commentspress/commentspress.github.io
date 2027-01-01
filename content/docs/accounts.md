---
title: Accounts and sign-in
linkTitle: Accounts
weight: 50
description: Roles, emails, confirming addresses, signing in with Google or GitHub, and blocking.
---

## Roles

The account made during the install can do everything. To give someone else a role, open **Roles**, enter the email address of their account, and choose a site and a role.

| Role | On that site |
| --- | --- |
| Author | Comments like anyone else, but guests cannot use their email address |
| Moderator | Also approves, rejects and deletes comments, and answers chats |
| Admin | Also sees the contact messages and manages the pages |

These roles count for one site only. The admin pages show moderators and admins the parts they can use, for their own sites.

## Email

Sending email is off until you turn it on under **Settings**. Choose the server's own mail, an SMTP server or SendGrid, then press **Save and send a test**.

Password resets also need the **Address of this site** on the same page. New installs fill it in. Once both are set, the sign-in page shows **Forgot your password?**

### Change the emails

**Edit emails**, on the same page, has the subject and text of every email CommentsPress sends, such as the one for a password reset. Write plain text or HTML. Values in braces, such as `{name}` and `{link}`, are filled in when the email is sent, and the page lists the ones each email has.

At the top are the HTML around all emails, where a logo or a footer can go, and their CSS. **Preview** opens an email with example values. **Save and send me a test** sends it to you, which is worth doing because mail readers differ in the CSS they show. To get an original text back, empty the field and save.

## Confirming email addresses

Anyone can type someone else's address when they make an account. To prevent that, open **Sites**, then **Settings** under the site's name, and tick **People with a new account confirm their email address before they can comment**. It is off until you do.

People then get an email with a link when they make an account. Until they open it and confirm, they can sign in and read, but not comment, reply, vote or report on that site. The comment box tells them so and can send the email again.

Accounts from before version 1.5.0 and people who sign in with Google or another service are not asked. It needs email and the **Address of this site**, as above. Without them nobody is asked.

If the site also lets visitors comment without an account, they can still do that with any address.

## Signing in with other services

People can sign in with Google, Facebook, GitHub, Microsoft or an OpenID Connect server of your own. For each one:

1. Open **Settings**, then **Set up providers**. The page shows a redirect address such as `https://comments.example.com/accounts/?action=oauth_callback`.
2. Register an application with the service and give it that address.
3. Copy the ID and secret it gives you into CommentsPress, and save.

A button for the service then appears on the sign-in page and in the comments. The applications are registered here:

- Google: [Google Cloud console](https://console.cloud.google.com/apis/credentials), as an OAuth client for a web application
- Facebook: [Meta for Developers](https://developers.facebook.com/apps/), with Facebook Login
- GitHub: [Developer settings](https://github.com/settings/developers), as an OAuth app
- Microsoft: [Entra admin center](https://entra.microsoft.com/), under app registrations. Add the optional claims `email` and `xms_edov` to the ID token, or nobody can sign in.

The ID and secret are entered once. After that the page only shows how the ID ends. To change them, remove them and enter new ones.

Some hosts, mostly on free plans, block connections to other servers, and then nobody can sign in this way. **Check the connection** on the same page tells you. When a sign-in fails, the window says why.

Someone who already has an account with the same email address gets that account, provided the service has checked the address.

## Blocking someone

Enter their email address under **Block an account** on the **Roles** page. They are signed out everywhere and cannot sign in again until you unblock them. Their comments stay. If a site allows guests, they can still comment there as a guest.
