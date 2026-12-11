// A closed task of a didactic test (```uloha fence) -> HTML card. Pure, so it can be tested from Node.
//
//     ```uloha
//     ---
//     spravne: B
//     vysvetleni: volitelný komentář zobrazený po odpovědi
//     ---
//     Která z vět je zapsána pravopisně správně?
//     A) první možnost
//     B) druhá možnost
//     ```
//
// The `---` header works like a page's frontmatter (`key: value` per line). Behaviour: lib/quiz.ts.

export interface QuizSpec {
	question: string[];
	options: { letter: string; text: string }[];
	spravne: string;
	vysvetleni?: string;
}

const OPTION_RE = /^([A-F])\)\s*(.*)$/;

export function parseQuiz(src: string): QuizSpec {
	const lines = src.replace(/\r/g, '').split('\n');
	if (lines[0]?.trim() !== '---') throw new Error('missing "---" header with `spravne: X`');
	const end = lines.indexOf('---', 1);
	if (end < 0) throw new Error('header is not closed by "---"');
	const head: Record<string, string> = {};
	for (const l of lines.slice(1, end)) {
		const m = /^(\w+):\s*(.*)$/.exec(l.trim());
		if (m) head[m[1]] = m[2];
	}
	const question: string[] = [];
	const options: QuizSpec['options'] = [];
	for (const raw of lines.slice(end + 1)) {
		const line = raw.trim();
		const m = OPTION_RE.exec(line);
		if (m) options.push({ letter: m[1], text: m[2] });
		else if (options.length && line) options[options.length - 1].text += ` ${line}`;
		else if (!options.length) question.push(line);
	}
	while (question.length && !question[question.length - 1]) question.pop();
	const spravne = (head.spravne ?? '').trim();
	if (!question.length) throw new Error('no question text');
	if (options.length < 2) throw new Error('fewer than 2 options (write them as "A) …")');
	if (options.some((o, i) => o.letter !== 'ABCDEF'[i] || !o.text))
		throw new Error('options must be A), B), … in order and not empty');
	if (!options.some((o) => o.letter === spravne)) throw new Error(`spravne "${spravne}" is not one of the options`);
	return { question, options, spravne, ...(head.vysvetleni ? { vysvetleni: head.vysvetleni } : {}) };
}

// Text is escaped; only <u> <b> <i> survive (a task often refers to an underlined word).
function inline(s: string): string {
	return s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/&lt;(\/?)([ubi])&gt;/g, '<$1$2>');
}

// The question as paragraphs of safe HTML (a blank line starts a new one, a newline is a <br>).
export function questionParagraphs(spec: QuizSpec): string[] {
	const out: string[] = [];
	let cur: string[] = [];
	for (const l of [...spec.question, '']) {
		if (l) cur.push(inline(l));
		else if (cur.length) {
			out.push(cur.join('<br>'));
			cur = [];
		}
	}
	return out;
}

// The task for the random drill (/cj/procvicovani/): safe HTML strings and the key as an option index.
export function quizData(spec: QuizSpec): { q: string[]; o: string[]; k: number } {
	return {
		q: questionParagraphs(spec),
		o: spec.options.map((o) => inline(o.text)),
		k: spec.options.findIndex((o) => o.letter === spec.spravne),
	};
}

export function renderQuizHtml(spec: QuizSpec): string {
	const paragraphs = questionParagraphs(spec).map((p) => `<p>${p}</p>`);
	const opts = spec.options
		.map(
			(o) =>
				`<li><button type="button" class="quiz-opt" data-letter="${o.letter}"><b>${o.letter}</b><span>${inline(o.text)}</span></button></li>`
		)
		.join('');
	const why = spec.vysvetleni ? `<p class="quiz-why" hidden>${inline(spec.vysvetleni)}</p>` : '';
	return `<div class="quiz" data-answer="${spec.spravne}"><div class="quiz-q">${paragraphs.join('')}</div><ol class="quiz-opts">${opts}</ol>${why}</div>`;
}
