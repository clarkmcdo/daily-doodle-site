# dailydoodleapp.com

The website for Daily Doodle, a painting journal for iPhone. Plain files, no build step, no trackers. Whatever is on `main` is live.

- `index.html` is the front page. It uses `home.css`, `home.js`, `pictures` and `sounds`, and shares `painting.jpg`, `icon.png` and `fonts` with the invitation page.
- `invite.html` is the page behind an invitation, at `/invite`. It uses `invite.css`, `painting.jpg`, `icon.png` and `fonts`.
- `card.jpg` is the big picture Messages shows with an invitation.
- `.well-known/apple-app-site-association` lets an iPhone open invitations in the app. Apple reads it from exactly that address.
- `CNAME` holds the web address, and `.nojekyll` makes GitHub serve the `.well-known` folder.

The app depends on `/invite`, `card.jpg`, `.well-known`, `CNAME` and `.nojekyll`. Please don't move or rename them.
