# 愛伴成長 ・ 育嬰知識大挑戰 (baby-quiz)

## Purpose

A quiz game for the kindergarten's public event 「愛伴成長 — 嬰兒成長禮 2026」. Participants play
one at a time: they choose a difficulty (初階 / 中階 / 高階), then a roulette picks 3 random
questions out of a 3×3 grid of that level's 9 baby-care questions,
each with four options. After every answer the correct option and an explanation are shown.
3 correct = gold medal, 2 = silver, 1 = bronze, 0 = an encouragement screen.

It is a plain static web page (HTML + CSS + JavaScript, no install, no internet needed), so it
runs on any computer with a modern browser. The whole game is drawn on a fixed 16:9 stage that
scales to the screen, so it looks the same on a laptop, TV or projector.

## Setup

Nothing to install.

1. Copy the whole `baby-quiz` folder to the event computer (USB / AirDrop / zip).
2. Double-click `index.html` (Chrome, Edge or Safari).
3. Press `F` (or the ⛶ button, top right) for full screen.

## How to play (operator guide)

| Step | Button | Keyboard |
| --- | --- | --- |
| Start | 開始挑戰 | `Enter` / `Space` |
| Choose difficulty | 初階 / 中階 / 高階 | `1` / `2` / `3` |
| Draw a question | 🎲 抽題目 | `Enter` / `Space` |
| Answer | click an option | `1`–`4` or `A`–`D` |
| Next question / see result | 下一題 / 看成績 | `Enter` / `Space` |
| Next participant | 下一位參加者 | `Enter` / `Space` |

Top-right buttons: ↺ 重新開始 (reset mid-game, asks to confirm), ⛶ full screen, 🔊 all sound
on/off, 🎵 background music on/off, EN / 中文 language switch (or press `L`).

Background music is a bouncy nursery-style loop (bell melody, oom-pah bass)
generated in the browser (no audio file). The notes are written out in `MELODY` and `CHORDS`. It loops
for as long as the page is open. It starts when the page opens if the browser allows sound
without a click; most browsers block that, so otherwise it starts on the first click, tap or key
press anywhere on the page. To have it play with no click on the event computer, quit Chrome
completely and start it with `--autoplay-policy=no-user-gesture-required`. To change its loudness or speed, edit `VOLUME`, `DUCK` (how much is kept while a game sound plays) and `STEP` in the
`Music` object in `js/app.js`.

## Editing the questions

All 27 questions live in `js/questions.js`, grouped into three levels (初階, 中階, 高階) of 9
each. Edit the text, save, and refresh the page.
`answer` is the position of the correct option: `0` = A, `1` = B, `2` = C, `3` = D.
Keep exactly 9 questions per level (one per grid tile) and 4 options each.

Each question also has an `en` block with the English `q`, `options` and `explain`. When you
change the Chinese, change the English to match, and keep the options in the same order.
Interface text in both languages (buttons, medal messages) is in the `STR` table at the top of
`js/app.js`. The game always opens in Chinese; the language can be switched at any point,
including in the middle of a question. The title in the backdrop artwork stays in Chinese.

English text is set in Nunito, a rounded font shipped with the game in `assets/fonts/` (SIL Open
Font License, licence file alongside), so accents and punctuation look right on any computer.
Chinese text uses the computer's own rounded Chinese font (圓體 on a Mac, 微軟正黑體 on Windows).

The first 初階 question and the 中階 toilet-training question were supplied by the organiser;
the rest were drafted from WHO / Hong Kong Department of Health guidance and chosen by the
organiser from a list of 30 candidates.

## Timer

Each question has a 15-second countdown; running out of time counts as a wrong answer.
Change `QUIZ_TIME_LIMIT` at the top of `js/questions.js` (set it to `0` to turn the timer off).

## Reviewing candidate questions

`review.html` is a phone-friendly page listing 30 candidate questions in three difficulty
levels (`js/candidates.js`). The reviewer taps 採用 / 不採用 on each, can type a comment, and
sends the result by WhatsApp. It is a record of the review round only and does not change
the game; the questions the game uses are in `js/questions.js`.

## Files

- `index.html` — page structure (start, difficulty, grid, question, award screens)
- `css/style.css` — all styling and animations
- `js/questions.js` — the question bank
- `review.html`, `js/candidates.js` — candidate question review page
- `docs/whatsapp-review.txt` — the 30 candidate questions as a ready-to-paste WhatsApp message
- `js/app.js` — game logic, roulette, synthesised sound effects, confetti
- `assets/fonts/Nunito-Variable.ttf` — font for the English text
- `assets/backdrop-v9.webp` — event backdrop artwork
