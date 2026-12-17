# Arena Event: Competition & Event Landing Page Template

A single event page driven entirely by **one file: `config.json`**. No HTML editing required.

## What's inside
```
arena-event/
├── index.html     # the page (only edit the og: lines for link previews)
├── arena.js       # logic: countdown, archive mode, data validation
├── config.json    # YOUR EVENT DATA: edit this file only
├── og-arena.png   # sample link preview image (replace with yours)
└── contoh/        # extra sample configs (tournament, webinar)
```

## 1. Edit your event data (10–15 minutes)
| Field | Meaning | Example |
| --- | --- | --- |
| `brand_name` | Organizer name (top left & footer) | `"Campus Coding Club"` |
| `event_title` | Event title | `"Spring Hackathon 2027"` |
| `tagline` | One line under the title | `"$2,000 in prizes"` |
| `accent_color` | Main color, hex | `"#2563EB"` |
| `deadline_iso` | Registration deadline (countdown target) | `"2027-02-15T23:59:00-05:00"` |
| `expired_at` | Page switches to archive mode after this | `"2027-03-01T23:59:00-05:00"` |
| `status` | `"active"` or `"archived"` (force archive) | `"active"` |
| `cta_label` / `cta_url` | Register button text and link | `"Register"`, `"https://forms.gle/..."` |
| `highlights` | Prizes / benefits | `["$2,000 prize pool"]` |
| `timeline` | List of `{ "date", "title" }` | `[{ "date": "Feb 1–15", "title": "Registration" }]` |
| `faqs` | List of `{ "q", "a" }` | `[{ "q": "Is it free?", "a": "Yes." }]` |
| `show_powered_by` | Show the "Powered by KilatWeb" footer link | `true` / `false` |
| `pixel_id` / `tiktok_pixel_id` | Optional Meta / TikTok Pixel IDs | `"123456789012345"` |
| `archive_message` | Optional message on the archive screen | `"Thanks for joining!"` |

Notes:
- Dates must be ISO 8601 with a time zone offset.
- The interface text is in Indonesian. To translate, edit the strings in `index.html` (search for "Hari", "Jam", "Pendaftaran", "Acara Ini Telah Selesai") and set `timeZone` in the `Intl.DateTimeFormat` call to your zone.
- Links other than `http(s)://`, `mailto:`, `tel:` or `#...` are ignored for safety.

## 2. Preview locally
The page fetches `config.json`, so serve the folder instead of double-clicking the file:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`. Preview states: `?preview=closed`, `?preview=archived`, `?config=turnamen`.

## 3. Deploy for free
- **GitHub Pages:** public repo → upload this folder → Settings → Pages → `main` / `(root)`.
- **Vercel:** import the repo → preset `Other` → Deploy.
- **Netlify Drop:** drag the folder onto app.netlify.com/drop.

## Link preview image
When your event link is shared on WhatsApp, LinkedIn or Instagram, those apps read the `og:` lines at the top of `index.html`, **not** `config.json`. Before you share the link:

1. Prepare a 1200×630 px image (a widened crop of your poster works), save it in this folder, e.g. `og-event.png`.
2. Open `index.html`, find the `og:title`, `og:description` and `og:image` lines, and replace them with your event title, a one-line pitch, and the **full URL** of the image, e.g. `https://<user>.github.io/<repo>/og-event.png`.
3. Once live, check it with [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). WhatsApp may keep showing an old preview in chats that already loaded the link.

## License
Standard commercial license: use it for your own events and for client events. Reselling or redistributing the template itself is not permitted.
