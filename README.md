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

- **Xavier green** (default): `index.html`, in the school's own bottle green and mustard gold
- **Night blue**: `index.html?theme=blue`

The strip at the top of the page has a switch between the two. The green theme is a set of overrides at the end of `assets/css/style.css`, plus a green-graded copy of the campus render (`assets/img/campus-night-green.webp`).

## Second design: Campus in Motion

`campus-in-motion/index.html` is a second, separate home page design in Xavier green and gold. Once GitHub Pages is on, it opens at `https://matricscorp.github.io/St-Xaviers-Korba-Landing/campus-in-motion/`.

1. **Hero:** "Campus in Motion", with Xaverians in the school uniform walking past the proposed new building, a slanted collage of athletics, robotics, music and painting, five number cards and the "Xavier's Campus Beat" news strip.
2. **Academics & Labs**
3. **Sports & Track: Building Champions** (the two figures are marked as samples)
4. **Kathak, Arts & ASTHETIKA e-Magazine**
5. **Admissions Open, 2026-27:** Nursery to IX & XI, four steps (marked as a sample), prospectus and enrol buttons. The buttons go nowhere in this demo.
6. **Campus Life: At I.T.I. Rampur, Korba:** a photo grid.
7. **Footer:** the school's office address, phone and email as listed on stxavierskorba.com.

Files: `campus-in-motion/index.html`, `campus-in-motion/style.css` and the pictures in `campus-in-motion/img/`. Fonts: Inter and Cormorant Garamond from Google Fonts.

The hero photo and most section photos are AI-generated samples. The building in the hero is the proposed design, not the present building. All of them are to be replaced with the school's own photos, taken with permission.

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
