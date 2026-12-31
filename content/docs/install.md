---
title: Install
weight: 20
description: Put CommentsPress on your own hosting with the install page or from the command line.
---

## What you need

- PHP 7.4 or newer
- A MySQL, MariaDB, PostgreSQL or SQLite database, with its PDO extension (`pdo_mysql`, `pdo_pgsql` or `pdo_sqlite`)
- About 2 MB of space, plus the database

Use HTTPS on a public site. People sign in here, and browsers block comments served over plain HTTP on an HTTPS page.

## With the install page

1. Download the zip file of the [latest release](https://github.com/commentspress/CommentsPress/releases/latest) and unpack it into your web space. A subdomain such as `comments.example.com` or a folder both work.
2. Open that address with `/install/` at the end.
3. Choose the kind of database and enter its details. For SQLite this is only a file name.
4. Enter an email address and password for the admin account. The password needs at least 8 characters, with a small and a capital letter, a number and a symbol.
5. Leave email off for now, or choose how to send it. You can change this later.
6. Press **Install** and sign in.

The web server must be able to write to the `config` folder. If a step fails, the page says why and nothing is saved. Once the install has finished, `/install/` no longer works.

Next, [add comments to a page](embed.md).

## From the command line

This does the same without a browser:

```bash
php install/cli.php --driver=mysql --host=127.0.0.1 \
    --dbname=commentspress --user=cp --pass=secret \
    --admin-email=you@example.com --admin-pass='ChangeThis!1'
```

With SQLite there is no server to set up. Keep the file outside the web folder:

```bash
php install/cli.php --driver=sqlite --sqlite=/home/you/data/comments.sqlite \
    --admin-email=you@example.com --admin-pass='ChangeThis!1'
```

`php install/cli.php --help` lists every option.

## With Softaculous

Each release has a Softaculous package for hosting companies, the file with `softaculous` in its name. The server's administrator unpacks it into `/var/softaculous/` and adds `commentspress` under **Add Custom Scripts**. Customers can then install, upgrade, clone and remove CommentsPress from their hosting panel. It uses MySQL or MariaDB.

## Redis or Memcached

You need neither. If your host has one, choose it under **Settings**, **Cache**, and enter its address or socket. PHP needs the `redis` or `memcached` extension. CommentsPress then keeps the comments that visitors read, and the counts for its limits, in that server. If the server stops answering, the site goes on without it.

## Behind a proxy

If your site is behind a proxy such as Cloudflare, enter the proxy's addresses under **Settings**, **Limits**. Otherwise all your visitors seem to have the same address and share one limit.

## Nginx and other servers

On Apache and LiteSpeed the included `.htaccess` files send API requests to the right place and keep private folders private. Other servers ignore those files, so you have to do both yourself. For nginx:

```nginx
location ~ ^/(bin|common|config|library|mail|migrations|model|rest|sql|tests|vendor|view)(/|$) { deny all; }
location ~ (\.(sqlite3?|db|sql|lock|md)|/composer\.json|/VERSION)$ { deny all; }
location /api/ { try_files $uri /api/index.php?$query_string; }
```

Put these before the block that runs PHP. If CommentsPress is in a folder, add the folder to each path.
