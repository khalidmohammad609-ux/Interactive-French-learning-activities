# Changelog

## 7 Dec 2026
- ⬆️ Upgrade 3 uploaded activities to the 13 Nov standard, keeping each one's own exercise logic, look and sentences:
  - « COD ou COI ? » (#20): same 20 sentences, same Step 1 (COD or COI?) and Step 2 (tap the words, hint then answer). Added: 4 rule cards with 🔊, « French in your English », 4 levels + menu + level bar, ② Write round (type the full answer, accent keys), ← Previous and clickable dots, name + un étudiant / une étudiante (the questions use the student's name), Points forts / Erreurs à revoir, results to the master page.
  - « Négation au passé composé » (#23): same 20 sentences and the same mistake checker (it names the fault: pas after the participle, ne → n', wrong auxiliary…). Added: step cards with 🔊 and colour legend (auxiliary green, participle stem blue + ending pink), « French in your English », 4 levels, ① Choose round whose wrong options are the classic mistakes, ← Previous and dots, name + persona (« je suis venu / venue » follows the student), Points forts / Erreurs à revoir + mistakes by type, results.
  - « QCM · Bienvenue à Luxembourg & Bruxelles » (#19): same 34 questions and explanations. Added: 8 levels by theme (last one mixes Luxembourg / Bruxelles traps), menu + bar, a hint on the 1st wrong answer, answer + explanation on the 2nd, options shuffled, 🔊, legend, « French in your English », name, Points forts / Erreurs à revoir, results.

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
