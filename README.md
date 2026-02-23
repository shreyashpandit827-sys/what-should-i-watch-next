# What Should I Watch Next

A dark-themed recommendation app where a **shadow agent** asks 8 preference questions (4-5 options each), then ranks and displays the top 4 suggestions (anime, manga, comics, web-series, movies) with image + match score.

## Run locally

Because this is a static app, you can open `index.html` directly, or serve it:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Features

- Shadow-agent styled interface in dark mode.
- Typing animation for each question prompt.
- 8-question adaptive taste capture flow.
- 4-5 answer options per question.
- Ranked top 4 recommendations with images and reasons.
- Broad taxonomy support with genres, sub-genres, and themes for high-coverage matching.
