---
title: "My social card pointed at the wrong address"
date: "2026-12-30"
draft: true
---

On 30 December the footer of my live site said "Live at" and then a long address I had never shared. The og:url tag in the page source showed the same address, so a LinkedIn card would point there too.

## The problem

My site has one short address, site-and-outreach-one.vercel.app. That is the one I give to people.

The footer showed a different one. It started with site-and-outreach-gaj1rd3t8 and went on with the name of my Vercel project. The day before, the same footer had shown site-and-outreach-a9n9z60wv. So the address was not only long. It changed with every deploy.

That matters for one reason. The card that LinkedIn draws is built from tags in the head of the page. My og:url and og:image tags used this address. A card shared today would point at a deploy that is already old tomorrow.

The page itself looked fine in the browser. Nothing was red. I only saw it because I read the footer and then the page source.

I had finished the metadata the same day, and the tests were green. I thought the card was done. A green test told me the tags existed. It did not tell me what was inside them.

## What I tried

First I looked for where the address comes from. One small file decides it.

```ts
export function siteUrl(): string {
  const set = process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (set && set.trim() !== "") return set.trim().replace(/\/+$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
```

This was the clue. The function wants NEXT_PUBLIC_SITE_URL. If that is empty, it falls back to VERCEL_URL. That is the address of one deploy. I had never set the first value, so every deploy printed its own address.

So the fix looked simple: set the value. I tried it on my laptop first. I built the site, and then I started the server with the value in front of the command. I expected the tag to show my short address.

```
$ npm run build
$ NEXT_PUBLIC_SITE_URL=https://site-and-outreach-one.vercel.app npm start
$ curl -s http://localhost:3000/ | grep -o '<meta property="og:url"[^>]*>'
<meta property="og:url" content="http://localhost:3000"/>
```

It still said localhost. The value was there when the server started, and the page ignored it. The function was not the problem. It was never asked.

Then I changed one thing. I set the value before the build, not before the start.

```
$ NEXT_PUBLIC_SITE_URL=https://site-and-outreach-one.vercel.app npm run build
$ npm start
$ curl -s http://localhost:3000/ | grep -o '<meta property="og:url"[^>]*>'
<meta property="og:url" content="https://site-and-outreach-one.vercel.app"/>
```

Now the tag showed the short address. The same code, the same value, a different moment.

## What worked and why

Setting the value at build time worked. Setting it at start time did not.

The reason is in how Next.js treats a name that starts with NEXT_PUBLIC. During the build it replaces the name in the code with the value it finds at that moment. After that the built files hold plain text. The server does not ask again when it starts.

My home page is also a static page. The build writes its HTML once, tags included. So the og:url tag is fixed text in a file before any visitor arrives.

In that failed attempt the build found no value. The function fell to its last line and wrote localhost into the page. Starting the server with the value changed nothing, because nothing was reading it any more.

On Vercel the rule is the same. The value belongs in the project settings, for Production. Then a new deploy has to run, because only a build reads it. Changing the setting alone does not change a page that is already built.

## What I would do differently

I would read the page source right after the first deploy. I would search for og:url and check the host with my own eyes.

I would also not trust a green test for this. My test checked that the tags exist. It ran on my laptop, where the address is always localhost. The wrong host only shows up on the live site.

And I would remember the word build. When a value seems to be ignored, I now ask one question first. Was it there when the site was built?
