---
title: "My article card had no picture on WhatsApp"
date: "2026-12-30"
draft: false
---

On 30 December I sent the link of my first article to myself on WhatsApp. The card showed the title and the first sentence, but no picture.

## The problem

My home page has a social card, a picture with my name and one line. When I share the home address, the picture shows.

My article address is /blog/social-card-wrong-address. For this address WhatsApp drew a small card with the title, the first sentence and the host. The picture was missing.

The article was about this same card. I had fixed the address of the card that morning. Now the card had the right address and no picture.

## What I tried

First I thought the picture itself was broken. I opened /opengraph-image on the live site, and the picture loaded. So the image was fine.

Next I read the tags. A card is drawn from tags in the head of the page, so I searched both pages for og:image.

```
$ curl -s http://localhost:3000/ | grep -o '<meta property="og:image" content="[^"]*"'
<meta property="og:image" content="http://localhost:3000/opengraph-image?2bf6501c312e769e"
$ curl -s http://localhost:3000/blog/social-card-wrong-address | grep -o '<meta property="og:image" content="[^"]*"'
$
```

The home page printed the tag. The article printed nothing. This was the clue. The article had og:title, og:description, og:url and og:type, but no og:image.

Then I opened the article page file. Its generateMetadata function returns an openGraph block with a type, a title, a description and a url. It has no images. I had assumed the picture would come from the layout, as the header and the footer do.

## The fix

That assumption was wrong. Next.js does not merge the openGraph block of a page into the block of the layout. The block of the page replaces the whole block of the layout. My layout had the picture, and my article dropped it.

The fix was to read the pictures from the parent and pass them on.

```ts
const images = parent ? ((await parent).openGraph?.images ?? []) : [];
```

I added images to the openGraph block of the article. Then I built the site again and ran the same search.

```
$ curl -s http://localhost:3000/blog/social-card-wrong-address | grep -o '<meta property="og:image" content="[^"]*"'
<meta property="og:image" content="http://localhost:3000/opengraph-image?2bf6501c312e769e"
```

Now the article has the tag. My tests did not catch this, because they check the title and the description of an article, not the picture.

WhatsApp keeps the old card for a link it has already seen. To see the new card I added ?v=2 to the end of the address and sent it again.
