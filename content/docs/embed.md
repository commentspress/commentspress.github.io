---
title: Add comments to a page
linkTitle: Add comments
weight: 30
description: The code to paste, static sites, and changing how the comments look.
---

Paste this where the comments should appear:

```html
<div id="commentspress"></div>
<script src="https://comments.example.com/public/embed.js"
        data-client="default"
        data-slug="my-first-post"></script>
```

Replace `comments.example.com` with your own address. **Sites** in the admin pages shows the code with your address already filled in.

| Attribute | What it is |
| --- | --- |
| `data-client` | The short name of the site, from the **Sites** page. A new install has one called `default`. |
| `data-slug` | The name of the thread. Pages with the same name share their comments. Without it, the address of the page is used. |
| `data-host` | Where CommentsPress is installed. Only needed when the script is loaded from somewhere else. |
| `data-target` | The `id` of the element to put the comments in, if it is not `commentspress`. |
| `data-css` | A stylesheet of your website to load into the comments, such as `/comments.css`. |

## Static sites

Put both tags in the layout for posts and leave out `data-slug`. Every post then has its own thread, named after its address. Tracking parameters such as `utm_source` do not count as part of the address.

In Hugo, for example, that is the end of `layouts/page.html`:

```html
<div id="commentspress"></div>
<script src="https://comments.example.com/public/embed.js" data-client="default"></script>
```

A post that moves to a new address starts a new thread. To avoid that, set `data-slug` to something that never changes, such as an ID in the post's front matter.

## Settings for each site

Open **Sites**, then **Settings** under the site's name.

![The settings of a site: name, websites that may use it, and options for guests, approval and replies](sites.png)

- **Websites that may use it** lists the addresses that may show these comments, such as `https://example.com`. A `*` lets any website show them.
- **Let visitors comment without an account** adds a form for a name and email address. The email address is never shown. Replying and voting always need an account.
- **Visitors who type the email address of an account have to sign in** stops guests from using a member's address. It also tells the guest that the account exists.
- **Hide new comments until someone approves them** is explained under [Moderation](moderation.md).
- **Allow replies to replies** lets threads go deeper than one level.

To run comments for another website, use **Add a site** on the same page. Its comments, settings and moderators are separate.

**Allowed websites**, on the **Settings** page, is a list for all sites together. With a list there, no other website can show comments, whatever a site allows. A `*` leaves it to each site.

## Colours and CSS

**Look of the comments**, in the same settings, has the button, background and text colours, light or dark, and round or square profile pictures. **Preview** opens the result.

For anything else, add your own CSS there. The colours are variables:

```css
:root { --cp-radius: 2px; --cp-border: #cccccc; }
.cp-comment { padding: 16px 0; }
```

To style all sites at once, use **CSS for all sites** on the **Settings** page. The colours and CSS of a single site win over it.

The comments are in a frame, so the CSS of your page does not reach them. To keep their styles with the rest of your website, put them in a file there and name it in `data-css`:

```html
<script src="https://comments.example.com/public/embed.js"
        data-client="default"
        data-css="/comments.css"></script>
```

The file has to be on the same website as the page.
