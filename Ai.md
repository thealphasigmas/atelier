# Pali Grove Dental Studio | Project & AI notes

[Back to the README](README.md) · [Appointment demo](https://thealphasigmas.github.io/atelier/pali-grove/appointments/)

## What this project is

An Astro website prototype for a fictional local dental practice. It demonstrates a brand, mobile navigation, treatment discovery, a visit FAQ and a browser-only appointment experience. The public build is marked `noindex, nofollow`. It is not a real clinic or a patient system, and its treatment copy is illustrative, not individualized medical advice.

## Where AI is used

- The site discloses that its clinic imagery is generated. The visuals illustrate the concept, rather than documenting a real facility, its staff, or its patients.
- The appointment demo does **not** use an AI model. Its behavior comes from TypeScript and ordinary browser form controls. It does not transmit or persist the user's selections.
- The source does not identify an image-generation model or license for the generated imagery. Do not infer either when republishing the assets.

## Implementation map

- [`src/content.ts`](source/pali-grove/src/content.ts) is the shared source for treatment descriptions, sample FAQs and the neighbourhood map link.
- [`src/layouts/Base.astro`](source/pali-grove/src/layouts/Base.astro) supplies the navigation, keyboard skip link and fictional-demo notice.
- [`src/pages/appointments.astro`](source/pali-grove/src/pages/appointments.astro) owns the demo states: input → review/edit → local confirmation. Optional treatment preselection is checked against the known list. Dates are computed using Asia/Kolkata.
- The editable Astro source lives in [`source/pali-grove/`](source/pali-grove/), with static output published under [`pali-grove/`](pali-grove/). The deployed base path is `/atelier/pali-grove`.

## Before changing the demo

1. Keep clinic identity, opening hours and scheduling clearly marked as sample content.
2. Check a treatment entry into the appointment form, missing fields, edit/back, IST date and time rendering, and final keyboard focus.
3. Check the mobile menu and FAQ with keyboard and touch. Re-check nested routes under the deployment base before publishing.
4. Do not treat the demo as ready for real appointment handling. That would need approved clinic information, appropriate privacy controls and a verified booking integration.
