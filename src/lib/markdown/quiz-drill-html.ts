// A ```drill fence (its body: a folder under src/content, e.g. `01-cj/08-procvicovani`) becomes the random
// drill: every ```uloha fence of the folder's pages is one task (lib/quiz-drill.ts runs it, docs/quiz.md).
import fs from 'node:fs';
import path from 'node:path';
import { parseOrderedName } from '../content-fs';
import { parseQuiz, quizData } from './quiz-html';

export function renderDrillHtml(dir: string): string {
	const root = path.resolve(process.cwd(), 'src/content', dir);
	const [subjectDir, groupDir] = dir.split('/');
	const base = `/${parseOrderedName(subjectDir).slug}/${parseOrderedName(groupDir).slug}`;
	const pages = fs
		.readdirSync(root)
		.filter((f) => f.endsWith('.md'))
		.sort()
		.map((f) => {
			const src = fs.readFileSync(path.join(root, f), 'utf-8');
			const title = /^title:\s*"?(.*?)"?\s*$/m.exec(src)?.[1] ?? f;
			const fences = [...src.matchAll(/```uloha\n([\s\S]*?)\n```/g)].map((m) => m[1]);
			return { href: `${base}/${f.replace(/\.md$/, '')}/`, title, fences };
		})
		.filter((p) => p.fences.length);
	const tasks = pages.flatMap((p, t) => p.fences.map((f) => ({ t, ...quizData(parseQuiz(f)) })));
	const json = JSON.stringify({ topics: pages.map((p) => p.title), tasks }).replace(/</g, '\\u003c');
	const links = pages.map((p) => `<a href="${p.href}">${p.title}</a>`).join(' · ');
	return `<div class="drill" data-drill>
<div class="drill-bar"><p class="drill-score" aria-live="polite">Správně <b data-score>0</b> z <b data-total>0</b></p></div>
<div class="drill-topics" data-topics role="group" aria-label="Témata"></div>
<div class="drill-card" data-card></div>
<p class="drill-hint">Klávesy A–D nebo 1–4 vybírají odpověď, Enter jde dál.</p>
<p class="drill-hint">Všechny úlohy po tématech: ${links}</p>
<script type="application/json" id="drill-data">${json}</script>
</div>`;
}
