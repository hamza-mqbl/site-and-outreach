---
title: "My social card pointed at the wrong address"
date: "2026-12-30"
draft: true
---

## The problem

Live site, 30 December. The footer and the og:url tag show a long deployment address, not site-and-outreach-one.vercel.app. A LinkedIn card would fetch its image from that address.

## What I tried

1. Read lib/site-url.ts. It wants NEXT_PUBLIC_SITE_URL, then falls back to VERCEL_URL. So the value was missing. This was the clue.
2. Built the site, then set the value when I started the server. og:url still said http://localhost:3000. Failed.
3. Set the value before the build. og:url showed the right address. Worked.

## What worked and why

Set the value at build time. Next.js writes a NEXT_PUBLIC value into the pages when it builds, so a later change is ignored.

## What I would do differently

Read the page source for og:url right after the first deploy, not after the card was built.
