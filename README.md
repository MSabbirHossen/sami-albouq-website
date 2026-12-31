# Website of Dr. Sami Albouq: design proposal

A clickable front end for a new course website, with the plan inside it.
This is a proposal, not the official site.

- Live preview: https://msabbirhossen.github.io/sami-albouq-website/
- Proposal and plan: https://msabbirhossen.github.io/sami-albouq-website/proposal/

## What is here

| Folder | What it holds |
|---|---|
| `index.html`, `courses/`, `graduation/`, `announcements/`, `about/`, `contact/`, `search/` | Student site |
| `admin/` | Admin panel demo. Nothing is saved or sent. |
| `design-system/` | Colors, type, components and writing rules |
| `examples/` | Error pages and dialogs |
| `proposal/` | Why, what changes, plan, questions, updates and contact |
| `assets/` | `site.css`, `app.js` and one script for each interactive page. `comments.js` is the review tool. `loader.js` is the page loader. `brand/` holds the logo and icons. |

Plain HTML, CSS and JavaScript. There is no build step.

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Updates

See [CHANGELOG.md](CHANGELOG.md).
