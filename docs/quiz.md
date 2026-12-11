# Quiz: practice tasks (`01-cj/08-procvicovani/`)

Closed tasks (A–D, one correct answer) as cards. Rules of highest importance are in [`AGENTS.md`](../AGENTS.md);
how the tasks are written is in [`quiz-style.md`](quiz-style.md).

## Where

- `src/content/01-cj/08-procvicovani/NN-<tema>.md` — **the archive by topic**, one page per topic
  (`title` = the topic name, shown on the card; `order` = NN). Plain topic pages, so they appear in the
  rail, search and sitemap, and all their tasks are on one page as cards you can click.
- `nahodne-procvicovani.md` (`order` -1, so it sits above the numbered topics without a number) holds a
  ```` ```drill ```` fence whose body is the folder (`01-cj/08-procvicovani`); `markdown/quiz-drill-html.ts` builds
  the page and `src/lib/quiz-drill.ts` runs it — **the drill**:
  all `uloha` fences of the folder's pages are read at build time, shuffled, one card at a time. Score "Správně X z Y"
  at the top (first tries only), topic chips filter the deck, a wrong task returns 3–6 cards later,
  keys A–D / 1–4 pick and Enter goes on. Nothing is stored. Only Czech for now.

## The task fence

````
```uloha
---
spravne: B
vysvetleni: optional comment, shown after the answer on the archive page
---
Question text (several lines = one paragraph with line breaks, blank line = new paragraph).
A) first option
B) second option
   a wrapped line continues the previous option
C) …
```
````

- The `---` header is read like frontmatter: `key: value` per line. `spravne` is required and must be one of
  the options; `vysvetleni` is optional.
- Options are `A)`, `B)`, … in order (2 to 6, none empty). A build error names the broken fence, in the
  archive page and in the drill alike.
- Text is escaped; only `<u>`, `<b>`, `<i>` are kept.
- Code: `src/lib/markdown/quiz-html.ts` (parse + HTML, tested in `tests/pure-modules.test.ts`),
  `remark-quiz.ts`, `src/lib/quiz.ts` (click on the archive page), `.quiz` / `.drill-*` in `styles/figures.css`.

## Adding tasks

Write them by [`quiz-style.md`](quiz-style.md), add the fences to the topic page (or a new `NN-<tema>.md`
page — a new topic chip appears by itself), run the independent check described there, `npm run build`.

## Rights

The CERMAT tests and keys are copyrighted by CZVV (`Předmětem autorských práv Centra pro zjišťování výsledků
vzdělávání`); the repo's open licence cannot cover them, and they carry third-party texts. So the site holds
**no CERMAT task text**: the tasks are original, written in the style of the test. The source PDFs stay in
`materialy/` (not published) and serve only as a model of the style.
