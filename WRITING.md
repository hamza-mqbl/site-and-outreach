# Writing notes

For each article, three lines: what it is about, what you cut, what was hard.

## Article 1: My social card pointed at the wrong address

- About: why the og:url tag and the footer of my live site showed a deployment address, and why setting NEXT_PUBLIC_SITE_URL after the build changed nothing.
- Cut: the paragraph about the green tests in "The problem", because "What I would do differently" says the same thing with the reason.
- Hard: saying why the fix works in plain words. The value is read at build time, not when the server starts.

## Article 2: My article card had no picture on WhatsApp

- About: why the card for my article had no picture when the home page card had one. The openGraph block of a page replaces the block of the layout.
- Cut: the paragraph about how many people see a card before they see the page. It was an opinion, and it did not help anyone fix the bug.
- Hard: keeping it short. The failed first attempt, opening the image address, is only two sentences now.
