# YouTube Updates

Live at `/youtube-updates` (the old `/nuggets` links redirect here). Daily posts on YouTube news, policy and
requirement changes and compliance, with success nuggets on some days. Each post stays up for 90 days.

## Post today's update

1. Copy `content/updates/2026-11-27.md` to `content/updates/<today's date>.md` (for example `2026-11-28.md`) and edit it:
   - `title`, `summary`, `date`
   - `category`: `Policy update`, `Requirement change`, `YouTube news`, `Compliance` or `Success nugget`
   - `source` / `sourceLabel`: link to YouTube's own page. Always add one for news, policy and compliance posts.
   - `banner`: the text for the shareable image (`kicker`, `headline`, `highlight`, and 1 to 3 `points`).
     The image is labelled "Success Nugget" for success nuggets and "YouTube Update" for everything else.
   - The body below the `---` is the full post, in Markdown.
2. Make the images: `npm run updates:render` (today) or `npm run updates:render 2026-11-28`.
   This writes `public/youtube-updates/<date>-feed.png` (4:5 post) and `<date>-story.png` (9:16 story/status).
3. Commit and push. Vercel rebuilds and the post goes live.

## The 90-day rule

- The build only includes posts from the last 90 days, so expired ones drop off at the next deploy.
- If the site hasn't been rebuilt, the page hides expired posts in the browser anyway.
- `npm run updates:prune` deletes expired Markdown files and images from the repo. Run it now and then, then commit.
