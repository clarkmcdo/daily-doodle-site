# dailydoodleapp.com

The website for Daily Doodle, a painting journal for iPhone. Plain files, no build step, no trackers. Whatever is on `main` is live.

- `index.html` is the front page. It uses `home.css`, `home.js`, `pictures` and `sounds`, and shares `painting.jpg`, `icon.png` and `fonts` with the invitation page.
- `privacy.html`, `terms.html` and `support.html` are at `/privacy`, `/terms` and `/support`. They use `pages.css`. The app and the App Store link to them, so keep those addresses. Change the date on a page when its words change.
- `invite.html` is the page behind an invitation, at `/invite`. It uses `invite.css`, `painting.jpg`, `icon.png` and `fonts`.
- `robots.txt` and `sitemap.xml` are for search engines. Add each new public page to the sitemap. The invitation page stays out of search results.
- `favicon.png` is the small picture beside the site's name in searches and tabs.
- `card.jpg` is the big picture Messages shows with an invitation.
- `.well-known/apple-app-site-association` lets an iPhone open invitations in the app. Apple reads it from exactly that address.
- `CNAME` holds the web address, and `.nojekyll` makes GitHub serve the `.well-known` folder.

The app depends on `/invite`, `card.jpg`, `.well-known`, `CNAME` and `.nojekyll`. Please don't move or rename them.
