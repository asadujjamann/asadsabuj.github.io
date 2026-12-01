# Izzi - Very Izzi design preview (December 2026)

Internal note for Asad. Do not send this file to Izzi.

## What this is

A full static demo of a redesigned veryizzi.com, built from her real posts, real
images and real Search Console data. No WordPress, no Elementor, no plugins.
If she approves it, rebuild in Elementor free + Hello theme. If she refuses,
nothing is lost.

## Pages

| File | What it is | Why it matters |
|---|---|---|
| `the-name-jar.html` | Single post template | **The money page.** 82% of her Google traffic lands here |
| `why.html` | Written consultation with her real numbers | The page that sells the job. Send her this link first |
| `index.html` | Home page | Looks good, but her home page got 4 clicks in 16 months |
| `picture-books.html` | Picture book shelf | Shows the shelf system works |
| `chapter-books.html` | Chapter book shelf | Every menu item works, nothing is a dead link |
| `moshpit.html` | Mosh Pit shelf | Her 7 non-review posts |
| `about.html` | About page | Now uses her real About copy, word for word |

## How to host it

Upload the whole folder to a subfolder on your server, for example
`asadsabuj.com/izzi-preview/`. Send her the link to `why.html` first.

All pages carry `<meta name="robots" content="noindex, nofollow">` and there is a
`robots.txt`. Keep both. The demo reuses her real post text, so an indexable copy
would compete with her own ranking page.

## Images

Book covers and her logo are hotlinked from veryizzi.com. They load fine in a real
browser. If you want the demo self-contained, download them into `assets/img/` and
swap the paths. Her Where's Halmoni post has no featured image, so that card uses a
typographic fallback on purpose.

## Content honesty - read before she asks

- The Name Jar review text is **hers, word for word**, taken from the live post.
- Reason 3 is shortened. Her full text for that section is longer. Drop the real
  text in before she reads it closely if you can.
- The About page is now her real About text, word for word, including the
  masters in library science line and the Haha'ing line.
- Card blurbs on the home page and archives are short descriptive lines I wrote,
  not her words. Tell her this so she is not surprised.
- Book facts (author, year, ages) are from the book. Confirm the age range if she
  queries it.

## Her Search Console numbers (pulled 1 Dec 2026)

- Last 16 months: 1,330 clicks, 176,000 impressions, 0.8% CTR, position 7.3
- Last 3 months: 124 clicks, 21,100 impressions, 0.6% CTR, position 6.5
- The Name Jar: 1,096 clicks from 127,874 impressions
- Home page: 4 clicks from 243 impressions
- Top queries: "the name jar story", "the name jar", "the name jar summary"

## Site findings to fix whether or not she takes the redesign

1. 417 comments pending moderation, four years of spam
2. Her photo loads from `veryizzili.com`, a second domain. It works today, but it dies if that domain lapses. It should be re-uploaded to her own site. (I checked: it is NOT broken. Do not tell her it is.)
3. Where's Halmoni has no featured image, and it is her second most-found post
4. Rank Math notice: trashed term needs a redirect from
   `/category/book-lists/my-10-favorite-books/`
5. Superb Addons asking to be updated

## Access

Your old login still works but you are **not admin**. `plugins.php` and
`update-core.php` both return "Sorry, you are not allowed to access this page."
Ask her to restore administrator before any build work.

## Budget reality

Her entire Upwork spend across four hires is $505, averaging $22.06/hr. Quote
accordingly. Fixed price beats hourly here, and a small monthly care plan is the
part worth winning.

## Build stack if she says yes

Hello theme + Elementor free + WPCode Lite for snippets. No paid plugin, no yearly
renewal. She was anxious about the Elementor Pro subscription in 2022, so this is
a selling point, not a compromise.


## Changes made 1 Dec 2026 (second pass)

- Her real photo added to the post author box, the home About block and the About page.
  It is 4:3 landscape and she is small in frame, so it is used as a rounded rectangle,
  not a circle. A circle crop would cut her out.
- About page rewritten with her own About text.
- Accent red darkened to #B83514. The old orange failed WCAG AA contrast with white
  button text (4.38:1). Now 5.9:1. Every colour pair on the site now passes AA.
- Built chapter-books.html and moshpit.html so every menu item works.
- No dead links left anywhere. Unbuilt post cards point to The Name Jar, and the
  demo bar on that page explains why.
- Library / indie / Amazon buttons are real working search links.
- Corrected the author-photo claim on why.html. It is not broken.
