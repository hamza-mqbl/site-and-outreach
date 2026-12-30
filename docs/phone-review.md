# Phone review (chapter 3.12)

Checked at 375 pixels wide. One line for each fix: what, which question or number, and the before and after file names.

1. Home, email link and "Open PersonAI" link: added --space-1 of padding above and below every link in the main text, because each link was only 21 pixels high, too small to tap (step 1, "is any link hard to tap"). Now 29 pixels. home-email-link-before.png, home-email-link-after.png
2. Header on every page: moved the gap between my name and the menu row from --space-2 to --space-3, because the two rows of links were 8 pixels apart (step 1, "is any link too close to another"). Now 16 pixels. home-header-links-before.png, home-header-links-after.png

I found two things to fix, not three.

## Notes

The six numbers after the fixes, from design-report.json:

- sizes: five on / and /style at 1280. /about uses three and the blog pages use four, all of them steps of my scale.
- ratio: 1.333 with no gap on / and /style. /about (largest gap 0.593) and the blog pages (0.31) at 1280 skip a step, because they have no lead or card title. No size is off the scale, so I changed nothing.
- measure_ch: 49.46 to 65.93 at 1280. 30.19 at 375, just above the floor of 30.
- spacing_share: 1 on every page.
- contrast_failures: none.
- accessibility: 100 on every page.

The five largest elements on my home page, with the three questions:

- Main heading: pass. It says who I am and names PersonAI, which a visitor can check. It is the first Home sentence in content/site.md.
- Lead: pass. It says the role I want and that I am available now. It is the second Home sentence.
- Section heading "Projects": pass. It tells a skimming visitor where the proof starts.
- Project title "PersonAI": pass. It is the name of my own app, and the card under it has the what, the why and the result.
- First card: pass. All four lines come from the PersonAI section of content/site.md.
