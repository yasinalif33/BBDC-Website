# BBDC Website Image Audit - 31 Dec 2026

Scope: every image use in the new frontend. Sources inspected visually: backend public media API (60 items returned), 20 published posts, 7 programmes, 13 events, board, funds. 73 unique candidate images downloaded and contact-sheeted. Blog post images were already topic-correct and were left as published. No stock, Unsplash, demo, or invented partner imagery used. Backend data was not changed; programme images are corrected by a frontend override map in `src/api.js` because the backend programme records point at wrong or missing files.

All chosen files live under `https://api.bbdc.org.bd/uploads/` and were verified HTTP 200 with dimensions (mostly 2048px wide; smallest is the 526x526 Ramadan artwork, noted below).

## What was wrong before

- Hero, Livelihood, Sewing and two donation pages all used one climate-poster photo (`legacy-18448-2026-07-23-01.jpg`).
- About, Food, Story and Ramadan donation all used one conference-audience photo (`legacy-18596-2025-11-05-01.jpg`).
- Mehendi, Education, Celebrate, School, Eid Joy and Zakat Education all used an illustrated cerebral-palsy campaign graphic (`legacy-18602-2025-09-08-01.jpg`), wrong for every one of those sections.
- Health used a cleanliness drive; Disaster used a measles-awareness session; Awareness used volunteers with backs to camera.
- Climate programme image (`legacy-18579-2026-05-22-04.jpg`) returns 404.
- Programme cards and donation-category cards had no images at all (icon only).
- Event cards/detail had no images (backend events have no imageUrl).
- Home intro, Volunteer, Transparency, Contact CTA, Where/How We Work, Impact, Get Involved, Zakat, Find Blood, Leave a Review and the empty states (campaigns, reports, news, quiz, frames, shop) had no image or a repeated wrong one.
- Public media gallery included a Cyclops/movie still (`legacy-18636-scaled_1000000020.jpg`) and a barbecue close-up (`legacy-18661-barb-q-spacial.jpg`); both are now filtered out of the frontend gallery.

## New mapping (section - new file - why)

| Section | New image | Why |
|---|---|---|
| Hero | legacy-18378-01-1.jpg (2048x1183) | Wide BBDC group with banner at blood-group camp, faces visible, strong wide crop |
| Home intro | legacy-18351-01.jpg | School health camp group with BBDC banner |
| About / Story | legacy-18536-2026-01-17-01-scaled.jpg | BBDC group indoors, wide |
| Volunteer CTA / Volunteer page | legacy-18590-2025-11-24-07.jpg | Volunteers cleaning together |
| Contact CTA | legacy-18586-2025-11-24-03.jpg | Cleanup group with banner |
| Celebrate / Mehendi / Frames | legacy-18498-2026-03-18-01.jpg | Girl showing mehendi, real Eid celebration |
| Programme: Health Camps | legacy-18558-2026-01-10-10.jpg | Blood-group camp with banner |
| Programme: Education | legacy-18410-2026-08-20-01.jpg | Classroom students |
| Programme: Food and Relief | legacy-18532-2026-02-16-01.jpg | BBDC Ramadan giving artwork (see limitation) |
| Programme: Livelihoods / Sewing / Shop | legacy-18442-2026-07-26-01.jpg | Sewing-machine handover |
| Programme: Climate | legacy-18594-2025-11-24-11.jpg | Neighbourhood cleanup, replaces 404 |
| Programme: Disaster Response | legacy-18457-2026-05-25-01.jpg | Cap/support distribution to workers (see limitation) |
| Programme: Social Awareness | legacy-18448-2026-07-23-01.jpg | Climate-awareness poster, now used where it fits |
| Donate: General Welfare | legacy-18481-2026-05-08-01.jpg | Community awareness session |
| Donate: Humanitarian Ramadan | legacy-18532-2026-02-16-01.jpg | Ramadan giving artwork |
| Donate: Eid Joy | legacy-18522-2026-03-17-01.jpg | Eid-er Hashi Season 4 event |
| Donate: Research and Development | legacy-18599-2025-11-05-04.jpg | Conference panel |
| Donate: Healthcare Support | legacy-18379-01-2.jpg | Adolescent health session |
| Donate: Zakat Education / School | legacy-18422-2026-07-30-01.jpg | School boys |
| Donate: Self-reliance | legacy-18491-2026-04-12-01.jpg | Elderly man with livelihood van |
| Where We Work | legacy-18592-2025-11-24-09.jpg | Neighbourhood cleanup in Barishal |
| How We Work | legacy-18598-2025-11-05-03.jpg | Planning/learning session |
| Impact | legacy-18563-2026-01-10-15.jpg | Crowded blood camp |
| Transparency | legacy-18542-2026-01-17-07.jpg | Document/certificate handover |
| Get Involved | legacy-18585-2025-11-24-02.jpg | Volunteers in street; each way-card now has its own topic image |
| Find Blood | legacy-18556-2026-01-10-08.jpg | Free blood-group camp banner |
| Leave a Review / Reports | legacy-18544-2026-01-17-09.jpg | Recognition handover |
| Zakat | legacy-18532-2026-02-16-01.jpg | Ramadan giving artwork |
| Events (cards, detail, home) | topic fallback by title | Dengue/awareness session, thalassemia blood camp, otherwise BBDC group; backend imageUrl still wins when set |
| Empty states: campaigns / news / quiz / frames / shop | Eid-er Hashi / conference panel / classroom / mehendi / sewing | Topic-correct real image instead of blank card |
| Video poster, partners, logo, favicon | unchanged | Real BBDC Day 2024 video, verified partner logos/seal, BBDC logo; already correct |

Programme cards, donation-category cards (home, donate index, other-categories grid), related programmes, get-involved way cards, and event cards now show images. Static images carry meaningful English and Bengali alt text (`IMG_ALT` in `src/data.js`). Hero and card crops use object-position around 35-38% so faces are not cut.

## Limitations, honest

- No real Ramadan/food-distribution photo exists in the 60 public media items, so Food and Relief, Humanitarian Ramadan and Zakat use BBDC's own Ramadan campaign artwork (526x526, the lowest resolution used). Replace with a real distribution photo when BBDC publishes one.
- No true flood/storm disaster photo exists in the public set, so Disaster Response uses the worker support distribution photo.
- Backend programme records still point at wrong/missing images; the frontend override map in `src/api.js` corrects display. Fixing the records in Admin is the durable fix.
- Events have no backend imageUrl; topic fallbacks are frontend-only until images are set in Admin.
- Published counts for videos, news, products, quizzes, frames, campaigns, reports, landing and thank-you pages are 0, so those sections show the new empty-state images until real content is published.
