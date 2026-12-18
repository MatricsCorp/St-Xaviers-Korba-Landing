# St. Xavier's Public School, Korba: home page design demo

A home page concept for St. Xavier's Public School, Korba, made by **Matrics Corporation** for discussion with the school.

> This is a design demo. It is not the school's official website. Figures, names and video clips on the page are samples until the school confirms them.

## What is on the page

1. **Hero:** "Every Child is a World of Possibilities", over a night render of the proposed campus with lit classroom windows, clear-glass panels and a 25+ years card.
2. **About:** Nursery to Class 12, with the school's key numbers.
3. **Five pillars:** academics, sports and performing arts, innovation and technology, holistic development, alumni.
4. **Campus life:** a short video with tabs for the basketball court, science lab and football ground.
5. **Smart school:** how the school OS shows up in a day, with a principal's dashboard and a parent app view (sample data).
6. **Admissions:** four steps and an enquiry form. In this demo the form sends nothing.
7. **Footer.**

## Two colour themes

- **Night blue** (default): `index.html`
- **Xavier green**: `index.html?theme=green`, in the school's own bottle green and mustard gold

The strip at the top of the page has a switch between the two. The green theme is a set of overrides at the end of `assets/css/style.css`, plus a green-graded copy of the campus render (`assets/img/campus-night-green.webp`).

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Publish with GitHub Pages

In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. The page will appear at `https://matricscorp.github.io/St-Xaviers-Korba-Landing/` after a minute or two.

The page has `noindex` set, so search engines will not list it while it is a demo.

## Facts to confirm with the school before going live

| Item | Shown on the demo |
|---|---|
| Year founded | 2001 (Silver Jubilee 2026) |
| Students / teachers | 1,800 / 90 |
| Classrooms / laboratories | 62 / 7 |
| CBSE affiliation number | 3330048 |
| Address | Ward No. 32, ITI Rampur, Korba, Chhattisgarh 495677 |
| Crest | "SX" placeholder shield, to be replaced with the school's crest once permission is given |
| Subjects, sports and clubs | Sample lists |
| Campus videos | Sample AI clips, to be replaced with the school's own footage, filmed with permission |

## Files

```
index.html
assets/css/style.css
assets/js/main.js
assets/img/campus-night.webp      night render of the proposed building (Matrics Corporation, Blender)
assets/img/campus-night-sm.webp   smaller copy for phones
assets/img/campus-night-green*.webp  green-graded copies for the Xavier green theme
assets/img/burst.webp             "world of possibilities" artwork
assets/img/burst-sm.webp          smaller copy for phones
assets/img/campus-life-poster.jpg first frame of the campus video
assets/video/campus-life.mp4      sample campus clips (AI generated, no audio)
```

Fonts: Playfair Display and Plus Jakarta Sans from Google Fonts.

## Accessibility and speed

- Works from phone width up; the hero stacks on screens under 860 px.
- Keyboard focus is visible, and there is a skip link.
- With "reduce motion" turned on, the animations stop and the video does not autoplay.
- The video plays only while it is on screen and has a pause button.

---

Design demo by Matrics Corporation · contact@matricscorporation.com
