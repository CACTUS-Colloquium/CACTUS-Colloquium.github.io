# CACTUS/P website

Source for <https://cactus-colloquium.github.io/>, the site for the Capital-Area Colloquium on Trustworthy and Usable Security/Privacy.

It's a [Jekyll](https://jekyllrb.com/) site, based on a customized copy of the [minima](https://github.com/jekyll/minima) theme. GitHub Pages rebuilds and publishes it automatically whenever `main` is pushed.

## How the site is organized

- **Each meeting is one post** in `_posts/`, named `YYYY-MM-DD-index.md` (for example `_posts/2026-12-14-index.md`).
- **The home page always shows the newest post.** `index.md` just pulls in the latest post's content, so publishing a new meeting page makes it the home page automatically.
- **"Prior Meetings" (`prior.md`) lists every post except the newest**, also automatically.
- **Images and PDFs** (maps, parking flyers, sponsor logos) go in `images/`.
- **Look and feel:**
  - `_sass/minima/custom-styles.scss` holds the site's styles (the "Desert Garden" design).
  - `_includes/header.html` and `_includes/footer.html` hold the header and footer.
  - `_includes/dmv-map.svg` is the region map with past hosts.
  - `images/cactus-outline.svg` is the cactus drawing in the home-page background.

## Run and test locally

You need Ruby and Bundler. On a Mac: `brew install ruby`.

```sh
bundle install                          # first time, or after the Gemfile changes
bundle exec jekyll serve --livereload
```

Then open <http://127.0.0.1:4000/>. The browser reloads when you save a file. Press Ctrl-C to stop. Changes to `_config.yml` need a restart of the server.

Before pushing, check these pages:
- **Home page** (`/`): it should show your new meeting. Check the schedule, the map image and the links.
- **Your meeting's own page** (`/YYYY/MM/DD/index.html`).
- **Prior Meetings** (`/prior/`): the previous meeting should now be listed there.
- **A narrow window**, to see the phone layout.

To check that the site builds without starting the server, run `bundle exec jekyll build`. The output goes to `_site/`, which is not committed.

**Troubleshooting:**
- **`cannot load such file -- logger`** (or `csv`, `base64`, `bigdecimal`): you're on Ruby 3.4 or newer, where those gems are no longer built in. They're listed in the `Gemfile`, so `bundle install` fixes it.
- **"Logger not initialized properly"**: a harmless warning from Jekyll 4.3 on new Ruby versions.
- **"port is in use"**: another `jekyll serve` is already running. Stop it, or run on another port with `--port 4001 --livereload-port 35730`.

## Add a new meeting page

1. **Copy the most recent post** to a new file named for the meeting date:

   ```sh
   cp _posts/2026-12-14-index.md _posts/2027-05-07-index.md
   ```

2. **Update the front matter** at the top. `title` is what shows on the Prior Meetings list:

   ```yaml
   ---
   layout: page
   title: May 7, 2027
   ---
   ```

3. **Update each section** of the page, using the formats below. Remove anything specific to the old meeting, such as the anniversary callout.

4. **Preview it locally**, then commit and push to `main` (see [Publish](#publish)).

The skeleton of a meeting page looks like this:

```markdown
---
layout: page
title: May 7, 2027
---

CACTUS/P Colloquium is a regional event for the Capital Area (and broader friends) to gather and discuss recent results in Usable Security and Privacy, broadly construed. The Colloquium consists of both research talks and networking events, and is hosted twice a year.

**The next CACTUS will be held on May 7, 2027 at <Host University> in <City, ST>.**

## Registration

Registration is [open](https://forms.gle/your-form-link)!

## Schedule

*Long talks are 10 minutes with 5 minutes of questions, and short talks are 3 minutes with 2 minutes of questions.*

* **9:00am: Arrival**
*Coffee, tea, light pastry and fruit*

...

## Location, directions, and other information

...

## Sponsors

We wish to thank ... for their support to make this event happen.
```

## Formatting reference

### Registration

While registration is open:

```markdown
Registration is [open](https://forms.gle/your-form-link)!
```

Once it closes, keep the link in an HTML comment so it's easy to reopen:

```markdown
Registration is (mostly) closed for this semester's event. Contact Michelle and Adam if you would like to request an exception. <!-- [open](https://forms.gle/your-form-link)! -->
```

### Schedule

The schedule is a bulleted list, and the site styles it automatically. Each block is drawn as a card, and blocks with no talks (arrival, breaks, lunch) are drawn as lighter cards. The styling only applies when the list comes directly after the `## Schedule` heading and the italic talk-length line. Keep that order and that exact heading.

Within the list:
- **Block lines:** each block is a top-level bullet with a bold time range and label.
- **Talks:** list them under their block as `Name -- Affiliation`.
- **Titles:** put each title one level further in, in italics and quotes.
- **Spacing:** leave a blank line between blocks.

```markdown
## Schedule

*Long talks are 10 minutes with 5 minutes of questions, and short talks are 3 minutes with 2 minutes of questions.*

* **9:00am: Arrival**
*Coffee, tea, light pastry and fruit*

* **9:15am-9:30am: Welcome and Intros**

* **9:30am-10:00am: Research Talks:**
  * Jane Doe -- University of Maryland
    * *"Title of a Long Talk"*
  * John Roe -- Johns Hopkins University
    * *"Another Long Talk"*

* **10:00am-10:20am: WiP/Short Talks**
  * Alex Smith -- The George Washington University
    * *"Title TBD"*

* **10:20am-11:00am: Break**

* **12:00pm-1:30pm: Lunch**

* **3:00pm-3:30pm: Birds of a Feather (BoF) Session 1**

* **4:00pm-4:15pm: Closing Remarks**

* **4:15pm: Departure**
```

Timing conventions from past meetings:
- **Long talks** get 15-minute slots (10 minutes plus 5 minutes of questions). **Short talks** get 5-minute slots.
- **Within a session,** long talks are grouped under "Research Talks" and short talks under "WiP/Short Talks".
- **Constraints:** check the talk sign-up sheet for speakers who can only attend in the morning or afternoon.

### Location and directions

- **Venue:** give the building and room, in bold.
- **Getting there:** add a bullet each for driving and parking, rideshare drop-off, and transit.
- **Images:** add an annotated campus map if you have one.

Use paths starting with `/` for images and files in `images/`. The same content appears both on the home page and on the meeting's own page, and relative paths only work on one of them.

```markdown
All events will take place at <Campus> in **<Building>, Room <N>**.

 * **Driving:** ...
 * **Uber/Lyft or drop-off:** ...
 * **Train/Metro:** ...

<center>
<img src="/images/Host-Campus-Map-2027.jpg" alt="Campus map with the walking route to the venue" width="80%">
</center>
```

Shrink large photos and screenshots before adding them; a few hundred KB is plenty. On a Mac:

```sh
sips -s format jpeg -s formatOptions 80 --resampleWidth 1100 big.png --out images/Host-Campus-Map-2027.jpg
```

### Sponsors

```markdown
## Sponsors

We wish to thank the [Sponsor Name](https://sponsor.example.edu/) for their support to make this event happen.

<center>
<img class="sponsor-img" src="/images/sponsor-logo.png" width="40%">
</center>
```

### Highlighted callout box

For a special note, wrap it in a `div` with the `anniversary` class, like the 5th-anniversary note on the Dec 2026 page. The `markdown="1"` part lets you use Markdown inside the box. It's displayed as a yellow box with a red "5" badge; change the badge in `custom-styles.scss` (`.anniversary::before`) if you reuse it for something else.

```markdown
<div class="anniversary" markdown="1">
**Bold lead-in.** The rest of the note, with [links](/2021/12/14/index.html) if you like.
</div>
```

## Publish

Commit and push to `main`. GitHub Pages rebuilds the site within a minute or two. To check the build status:

```sh
gh api repos/CACTUS-Colloquium/CACTUS-Colloquium.github.io/pages/builds/latest --jq '.status, .error.message'
```

`built` means it's live, and `errored` gives the reason. You can also check the repo's **Settings → Pages** page on GitHub.

> **GitHub builds the site differently from your machine.** GitHub Pages uses its own fixed setup: Jekyll 3.x with an older Sass compiler (LibSass). In the `.scss` files, stick to plain CSS:
> - **Don't use** `@use`, `math.div()`, or other newer Sass features. They work locally and then break on GitHub.
> - **For division,** multiply instead (`$x * 0.5`), or use CSS `calc()`.
>
> After a styling change, check the live site once the build finishes.

## Update the host map

The map in the header and footer marks every institution that has hosted CACTUS/P. It's generated from US Census state boundaries by `script/host-map/make.mjs`. When a new institution hosts:

1. **Edit `script/host-map/make.mjs`:**
   - Add the host to `HOSTS`, with a tooltip, longitude and latitude.
   - If the host is in a new city, add an entry to `LABELS` as well.
   - For a host that has hosted before, just add the date to its tooltip.
2. **Regenerate the map** (needs Node.js):

   ```sh
   cd script/host-map
   npm install
   npm run build
   ```

   This rewrites `_includes/dmv-map.svg`.
3. **Preview locally** and adjust the label offsets (`dx`/`dy`) if labels overlap. Then commit both files.

The visible area (`LON0`/`LON1`/`LAT0`/`LAT1`) currently covers northern Virginia up to just north of Pittsburgh. Widen it if a host is outside that box.
