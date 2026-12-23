---
title: "Code Can Be Reverted, but Migrations Cannot"
date: 2026-12-23T08:38:38+08:00
description: "Claude is said to have written 100% of Claude Code's code for about a year. But in a web app, code can be reverted while a database migration cannot be undone so easily. A thought on why development methods, delivery, and operations need to be considered and evolved together as a set."
tags:
  - tech
  - ai
  - database
image: /images/posts/ai-webapp-migrations/hero.png
imageAlt: "A pencil drawing on cream paper. On the left, a small robot works at a laptop, next to a stack of database cylinders. A craftsman fits a wooden plank onto a stepped structure of beams. No text."
lang: en
---
Anthropic's Boris Cherny appeared on Lex Fridman's podcast and said that Claude has written 100% of Claude Code's code for about a year ([Lex Fridman Podcast #507](https://lexfridman.com/boris-cherny-katelyn-lesse)). Another Claude reviews the code that gets written, and yet another Claude checks security, approves it, and merges it. Boris himself said he stopped reading the code about six months ago.

It is an amazing story, and yet I found myself wondering how this would work if it were a web app. With a CLI tool, even if the code goes wrong, you can revert it fairly easily. But with a web app, the hardest part is the database migration. Code can be reverted, but once a schema change or a data migration has been applied to production, it cannot be undone easily.

## The Hard Part of Web Apps Is Migration

There have been several reports of AI agents carrying out destructive operations on production databases. One report says Claude Code ran an ALTER TABLE that dropped a column on a production database when it had only been asked to investigate ([Issue #46684](https://github.com/anthropics/claude-code/issues/46684)), and another says it wrote a migration that dropped a column without moving the data ([Issue #63763](https://github.com/anthropics/claude-code/issues/63763)). In the latter case, commenters pointed out that the destructive change was a file write rather than a command, so a guard that watches commands could not stop it.

Various countermeasures are also being tried. Block's SchemaBot handles schema changes for more than 700 production databases, and it states the policy that guardrails belong on the server side, not in prompts ([SchemaBot](https://github.com/block/schemabot/)). Langfuse registered its migrations directories in CODEOWNERS and made maintainer approval mandatory ([PR #21861](https://github.com/langfuse/langfuse/pull/21861)). There are also mechanisms like pgroll, which serves the old and new schemas at the same time so that a change can be rolled back immediately before it is completed ([pgroll](https://github.com/xataio/pgroll)). What they seem to have in common is that they try to protect, through mechanisms, what happens after the code is written.

## Development Methods, Delivery, and Operations as a Set

Looking at all this, I feel that writing code faster with AI is not enough on its own. If the way code is written has changed, then the way it is delivered and operated has to change along with it. I think development methods, delivery, and operations always have to be considered and evolved together as a set.

## Once a Pattern Emerges

To be honest, though, AI is already replacing quite a lot, not only writing code but also everything from project management through operations. Maybe we are only struggling with how to run migrations because we are still in a transitional phase where no answer has settled yet. Just like past architectures and frameworks, once something emerges that feels like "this is it," perhaps people will stop thinking hard about it each time, and it will become something you just adopt and be done with.
