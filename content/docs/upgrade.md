---
title: Upgrade and back up
weight: 80
description: Moving to a new version without losing comments, and what to keep a copy of.
---

## Back up

Two things are worth keeping:

- The database. This is where the comments, accounts and settings are. Use your host's backup page or a tool such as `mysqldump`. For SQLite, copy the file.
- The `config` folder. It has the details of the database.

## Upgrade

1. Make a backup.
2. Download the [latest release](https://github.com/commentspress/CommentsPress/releases/latest) and copy its files over the old ones. The release does not contain your `config/db.php` or `config/connections.php`, so your settings stay.
3. Sign in and press **Finish the upgrade** on the dashboard, if it is there. It updates the database and deletes files the new version no longer has. On the command line, `php install/upgrade.php` does the same.

Running the upgrade twice does no harm. Your comments, settings and sign-ins are kept.

## Move to another server

Copy the files and the database to the new server, then change the database details in `config/db.php`. If the address changes too, update **Address of this site** under **Settings** and the script tag on your pages.
