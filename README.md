<h1 align="center">Pali Grove Dental Studio</h1>
<p align="center"><strong>THE SIGMAS · ATELIER Web Concepts</strong><br>A neighbourhood dental website concept set in Bandra West, Mumbai.</p>
<p align="center"><a href="https://thealphasigmas.github.io/atelier/pali-grove/">Explore the site</a> · <a href="https://thealphasigmas.github.io/atelier/pali-grove/appointments/">Try the appointment flow</a> · <a href="Ai.md">Project &amp; AI notes</a></p>

![Illustrative treatment room in the fictional Pali Grove studio](pali-grove/images/operatory-880.webp)

> **Portfolio demo.** Pali Grove is fictional, its imagery is generated, and its booking flow does not make real appointments.


## Appointment preview

[![Pali Grove’s sample appointment form with visit reason, language, date and time](readme-media/appointment-demo.webp)](https://thealphasigmas.github.io/atelier/pali-grove/appointments/)

## Explore the concept

| Area | What to try |
| --- | --- |
| **Treatments** | Browse six care categories and open a relevant sample appointment. |
| **Studio** | Explore the interiors and the visual identity of a Bandra neighbourhood clinic. |
| **Your visit** | Expand the FAQ and open the neighbourhood map. The map points to Pali Hill, not a clinic address. |
| **Appointment demo** | Pick a treatment, language, date and time in IST. Review, edit or complete the fictional visit without sending anything. |

<details>
<summary><strong>How the appointment demo works</strong></summary>

A treatment link can preselect a visit reason. Choosing a sample day enables the time selector, and Saturday has its own set of sample times. The review panel summarizes all choices before a local confirmation. No patient record, email, payment or clinic calendar is involved.

</details>

## Run locally

```sh
cd source/pali-grove
npm ci
npm run dev
```

Open the local address shown by Astro, with the path `/atelier/pali-grove/`. Use `npm run build` for the static output and `npm run preview` to inspect it before publishing.

| Path | Purpose |
| --- | --- |
| [`source/pali-grove/`](source/pali-grove/) | Astro source: pages, shared layout, styles, assets and demo scripts |
| [`pali-grove/`](pali-grove/) | Built static files served from the repository's Pages path |
| [`Ai.md`](Ai.md) | Scope, generated-image disclosure and maintainer checks |

If you were looking for the **ATELIER 3D product customizer**, [try it in the separate browser-project collection](https://thealphasigmas.github.io/gamesbygtaastra6.3/atelier/). This repository documents the Pali Grove website concept.

Font notices: [DM Sans](pali-grove/fonts/dm-sans-license.txt) and [Instrument Serif](pali-grove/fonts/instrument-serif-license.txt).
