# Queenstack Community

A student-led community at Queen’s University Belfast, GIFT City. This website documents campus events, workshops and collaborations. The event cards open recaps with photographs, speaker profiles and the Devcon Mumbai podcast.

[Public website](https://queenstack.web.app/) · [LinkedIn](https://www.linkedin.com/company/queenstack-community/)

## Local preview

From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [the home page](http://127.0.0.1:8000/), [the Devcon podcast](http://127.0.0.1:8000/#devcon-podcast) or [the Chapter 2027 ticket](http://127.0.0.1:8000/#chapter-2027). The site uses static HTML, CSS and JavaScript. No build step is required.

## Editing and release

- Edit [public/index.html](public/index.html) for the page, event copy, styling and interactions. Images and fonts live in [public/assets](public/assets/).
- Check that cards open again after closing, verify the photo galleries, and try the ticket on a narrow screen.
- [firebase.json](firebase.json) serves only `public/`. The hosting target `queenstack` maps to the site `queenstack` in the Firebase project `queenstack-7f6fb`.
- This repository includes no deployment automation. An authorised maintainer can publish a reviewed version with `firebase deploy --only hosting:queenstack --project queenstack-7f6fb`.

Keep the attribution in the page footer and the font licences with their assets. Check permission before sharing event photos outside the site.
