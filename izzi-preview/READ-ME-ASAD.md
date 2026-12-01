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
| `picture-books.html` | Category archive | Shows the shelf system works |
| `about.html` | About page | Copy is a draft for her to rewrite |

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
- Card blurbs on the home page and archive are short descriptive lines, not her
  words. The About page copy is a draft. Tell her this so she is not surprised.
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
2. Author photo points at `veryizzili.com` instead of `veryizzi.com`, broken for years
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
