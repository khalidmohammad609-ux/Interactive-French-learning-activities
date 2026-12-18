# Changelog

## 18 Dec 2026
- 🎬 Each activity now has two separate NotebookLM sources (feedback 18 Dec): a 📺 Explainer source (the full lesson notes, as before) and a new ⚡ Short source (one idea: the first rule, 3 examples, one common mistake, a quick quiz). Both can be edited in the 🎬 Videos panel and 💾 saved per activity; ↺ Automatic builds them again from the activity. The guide now says to tick only « Explainer » or only « Short » in NotebookLM's Sources before each video. Database: two new columns, `src_long` and `src_short` (supabase/schema.sql, run once).
- 🎬 Lesson notes keep their blank lines between sections (they were joined into one line before).
- 🃏 « Je me lève, il se lève »: a « Cartes-éclair : ma journée » warm-up added between the rule cards and Niveau 1 (12 picture cards made in Canva, French only: tap to flip, 🔊, ◀ ▶, 🔀). The exercises, levels and scoring are unchanged. The activity now comes from GitHub (activities/je-me-leve-il-se-leve.html) instead of the master-page upload; same link, same results, same videos.

## 14 Dec 2026
- 🎬 On-screen text made a hard rule (the « French Nationalities » explainer came out with drawings and almost no French text): both prompts now open with an ON-SCREEN TEXT block (every slide carries text, no picture-only slide while French is spoken, both forms side by side when comparing), the lesson notes repeat it at the top and next to the model answers, the guide recommends the Classic visual style (not Whiteboard) for both videos, and step 5 adds a « Text check » before publishing.
- 🎬 Video prompts are made for the public YouTube channel (feedback #30, #31): they never mention the activity, an exercise, app, website, class or the source's title. The short now ends with a one-line summary of the rule, and the explainer with a summary and « À bientôt ! ». In the lesson notes, « ABOUT THE ACTIVITY » became « INTRODUCTION » and « THE ACTIVITY: LEVELS » became « THE SUB-TOPICS ».
- 🎬 Both prompts ask for a male narrator voice for the whole video (feedback #32).

## 9 Dec 2026
- 🎬 Video guide prompts are general (feedback #27): no university, class or batch names; the audience is « adult beginners learning French (A1–A2) ». Batch names are removed from the topic, and RRU in example sentences becomes « l'université ».
- 🎬 Video prompts insist on on-screen text: every French example spoken must be written in full on screen at the same moment, with its English meaning below; mistakes shown crossed out with the correction.
- 🎬 Video prompts: on-screen text must be word for word what is said, never shortened (found by watching the « C'est ou il est ? » video with vidIQ).
- « C'est ou il est ? »: « La consule » replaced by « L'ambassadrice » (the video narrator read it as « console »).

## 4 Dec 2026 (3)
- ⬆️ Upgrade « Badge des institutions » (#15) to the 13 Nov standard. The badge maker is kept as it was (same professions, institutions and sigles, responsibilities, badge and presentation sentences), now at the end of the page and pre-filled with the student's name and Madame / Monsieur. Added before it: 3 rule cards (à + institution → au / à la / à l' / aux · de + domain → du / de la / de l' / des · je suis + profession, no article, masculine / feminine) with 🔊, colour legend, « French in your English », the word bank, and 4 levels (16 questions, ① Choose then ② Write) in which the student plays themselves. Same link and settings as the uploaded version.

## 4 Dec 2026 (2)
- ⬆️ Upgrade « C'est ou il est ? » (#12) and « Il est avocat, elle est avocate » (#13) to the 13 Nov standard, both built on Dr. Khalid's « look after the verb » logic: un / une / des / le / la, mon / ma or a name → c'est / ce sont; an adjective or a profession alone → il / elle est, ils / elles sont; English trap « Il est un avocat ». 4 levels each, ① Choose then ② Write. Same links and settings as the uploaded versions.

## 4 Dec 2026 (new app)
- ⬆️ Upgrade « Il est avocat, elle est avocate »: reverted the same day at Dr. Khalid's request (the rebuild changed the core logic of the activity). The uploaded original is live again, same link and settings.
- New app: a newer GitHub version of an activity can replace one uploaded from the master page; the upload's settings (title, 🙈 hidden, 🎬 videos, 📧 email) and its link stay.

## v1.1 — 19 Nov 2026
- Added activity « L'imparfait » (OD1 Unité 6), from issue #1. Results bridge now also reads older-format pages (tries/type).
- ➕ Add activity: « 🔗 Add from a claude.ai link » sends the link to Claude as a GitHub issue (label add-activity).
- Master page: ➕ Add activity (upload or paste an .html file; stored in Drive folder « French activities — files », listed in the « Activities » tab of the Sheet). Warns if a page won't save results.
- Each activity card: ✏️ Edit details, 🙈 Hide/👁 Show on the student page, 🗑️ Remove (with ♻️ Restore), ⬆️ Upgrade, 🎬 Videos.
- ⬆️ Upgrade: checks the page against web/standard.json (the current standard), lists every feature as present / missing / check; choose Keep · Add · Change · Remove per feature; sends an « upgrade » request to Claude as a GitHub issue.
- 🎬 Videos: step-by-step NotebookLM guide built from the activity (lesson notes source + Explainer prompt + Short prompt); paste the video links and students see a « 🎬 Watch first » box at the top of the activity (YouTube / Drive play inside the page).

## v1.0 — 19 Nov 2026
- Apps Script web app: results of each finished level are saved silently to a Google Sheet (name, date and time, activity, level, score, first/second try, errors, device).
- Student page listing the activities.
- Private master page: activity links with Copy/Open, results table with filters (activity, date, name), « By student » view, totals, link to the Sheet.
- 💬 Feedback box that opens a GitHub issue for Claude.
- First activity: « Je te présente… » (OD1 Dossier 1 Unité 1).
- Results that fail to send (no network) are kept on the device and sent at the next visit.
