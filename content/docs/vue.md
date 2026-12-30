---
title: Comments in Vue
linkTitle: Vue
weight: 74
description: Vue components for comments and a contact form, with previews.
previews: vue
---

The [script tag](embed.md) works in a Vue app as well. Use these components when the comments should be part of your own page, with your own styles. They call the [API](api.md) and need no other packages. Copy the files into one folder and change them as you like.

The previews run the files shown here on sample comments in your browser. Nothing you write in them is sent or kept.

## Before you start

- In CommentsPress, add the address of your app to **Websites that may use it** under **Sites**, or the browser will not let it read the answers. While you develop, that includes `http://localhost:5173` or wherever your app runs.
- Set `HOST` and `SITE` in this file. All components use it:

{{< file "commentspress.js" >}}

## A list of comments

For a page where people only read:

```vue
<script setup>
import CommentList from './comments/CommentList.vue';
import './comments/comments.css';
</script>

<template>
  <CommentList page="my-first-post" />
</template>
```

{{< preview "CommentList" >}}

{{< file "CommentList.vue" >}}

A comment shows its replies by using itself again. Its slot can add something below each one, which the next example uses for the reply form.

{{< file "CommentItem.vue" >}}

## Writing and replying

```vue
<Comments page="my-first-post" />
```

Readers sign in with their CommentsPress account. In the preview, any email address and password will do.

{{< preview "Comments" >}}

{{< file "Comments.vue" >}}

{{< file "CommentForm.vue" >}}

{{< file "SignIn.vue" >}}

The list has a `page_info` with the settings of the page, so the component knows whether comments are closed, wait for approval, or can be nested.

The access token works for an hour and is gone when the page reloads. To keep people signed in, store the `refresh_token` and exchange it at `/auth/refresh`.

## A contact form

Messages arrive under **Messages** in the admin pages. No account is needed.

```vue
<ContactForm />
```

{{< preview "ContactForm" >}}

{{< file "ContactForm.vue" >}}

## Styles

The components have few classes, so they take on the look of your page. This is what the previews use:

{{< file "comments.css" >}}
