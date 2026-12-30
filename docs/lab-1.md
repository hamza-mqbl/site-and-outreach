# Lab 1: the site

## Content checklist (chapter 2.4)

1. The home section has exactly two sentences.
2. Each project has What, Why and Result, and a link or a line starting "No link because".
3. The about story is one specific moment, not a list of traits.
4. The ask names one action and one way to reach you.
5. `grep -inE "todo|lorem|project 1|project 2|passionate|welcome to" content/site.md` prints nothing.
6. You can point at the line that proves each of the five above.

## Three questions (chapter 2.12)

The first heading in my content doc: "I am Hamza Maqbool, a full-stack and AI engineer who built PersonAI, an AI day planner that is live on iOS and Android with 2,500+ users."

1. Does it carry information the visitor needs? Yes. It says who I am, what I do, and one thing I built that they can find in the App Store and on Google Play.
2. Can I say who it is for and why I chose it? It is for a hiring manager who gives the page a few seconds. I chose PersonAI as the proof because it is live, and the user count can be checked.
3. Does it come from my own content? Yes. It is the first sentence under Home in content/site.md, and the number is the one in the PersonAI result.

## Three questions (home) (chapter 3.4)

The hero: my first sentence as the heading, my second sentence as the lead, and my email address as a link.

1. Does it carry information the visitor needs? Yes. It says who I am, one thing I built, the kind of role I want, that I am available now, and how to reach me.
2. Can I say who it is for and why I chose it? It is for a hiring manager who reads only the top of the page. I chose an email link because the ask in my content doc is one action: email me.
3. Does it come from my own content? Yes. Both sentences are the two Home sentences in content/site.md, and the address is the one in The ask.

The first card: PersonAI.

1. Does it carry information the visitor needs? Yes. It says what I built, why the duplicate checks exist, and the result: 2,500+ users and a 98% crash-free session rate.
2. Can I say who it is for and why I chose it? It is for someone who wants proof before they email me. PersonAI comes first because it is live and they can open it.
3. Does it come from my own content? Yes. The four lines are the What, Why, Result and Link of PersonAI in content/site.md.

What I removed or rewrote: nothing failed, because every line on Home is copied from content/site.md, which already passed the checklist in chapter 2.4. I added no picture. I do not have a screenshot of the app that I have checked against my content doc, and an empty picture box would fail question 1.

## About: what I cut (chapter 3.5)

The moment in my story: early versions of PersonAI ignored what a user had just typed, and I found it by using the app myself.

What I cut: the words "in a session" from the second sentence, and I split two long sentences so each one is 20 words or fewer. The facts did not change. I added no list of skills, because the two project cards on Home already show them with a result. I chose no photo.

## Blog: one list, one filter (chapter 3.7)

The index and generateStaticParams both call listPosts() in lib/posts.ts, and the draft filter sits inside that one function. If each had its own filter, they could disagree. The index would hide a draft, but the build would still make its page, so anyone who typed or guessed the address could read unfinished work. With one filter, a draft has no row and no page. The article page also calls notFound() when getPost() returns nothing, so an unknown address answers 404.

## The card (chapter 3.8)

If the image failed, a stranger would see a card with a grey box or no picture, with my title and description beside it. Then og:title carries the message, so it says my name and what I do: "Hamza Maqbool, full-stack and AI engineer". The description adds the proof, PersonAI.

## First article: what I cut and kept (chapter 3.10)

I cut the paragraph about the green tests from "The problem". It was true, but the last section already says a test that checks a tag exists does not check what is inside it. I almost cut the paragraph about the home page being a static page. I kept it, because it explains why starting the server with the value could not change the tag.

## Second article: day one advice (chapter 3.11)

On day one I would tell myself: when a page sets its own openGraph block, check the page source for og:image, because the block of the page replaces the block of the layout.

## Phone review (chapter 3.12)

The fix that changed the first five seconds is the gap in the header. On a phone my name and the menu are the first things on the screen, and the two rows of links were 8 pixels apart. Now they are 16 pixels apart. The link padding matters later, when a visitor wants to tap my email address.

## Article outline (chapter 3.10)

- Title: a problem you had
- Problem: what you expected, what happened
- What I tried: two or three attempts, including failures, with the command or output
- What worked and why
- What I would do differently
