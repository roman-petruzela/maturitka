// Random drill (/cj/procvicovani/): a shuffled deck of the tasks of the chosen topics, one card at a time.
// A wrong task comes back a few cards later; the score counts first tries only. Nothing is stored.
interface Task {
	t: number;
	q: string[];
	o: string[];
	k: number;
}

const LETTERS = 'ABCDEF';

function shuffle<T>(a: T[]): T[] {
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

export function initDrill(): void {
	const root = document.querySelector<HTMLElement>('[data-drill]');
	const raw = document.getElementById('drill-data')?.textContent;
	if (!root || !raw) return;
	const { topics, tasks } = JSON.parse(raw) as { topics: string[]; tasks: Task[] };
	const card = root.querySelector<HTMLElement>('[data-card]')!;
	const scoreEl = root.querySelector<HTMLElement>('[data-score]')!;
	const totalEl = root.querySelector<HTMLElement>('[data-total]')!;
	const chips = root.querySelector<HTMLElement>('[data-topics]')!;
	const active = new Set(topics.keys());
	let deck: Task[] = [];
	let current: Task | null = null;
	let answered = false;
	let seen = new Set<Task>();
	let right = 0;
	let total = 0;

	const buildDeck = () => {
		deck = shuffle(tasks.filter((t) => active.has(t.t)));
		seen = new Set();
		right = total = 0;
		next();
	};

	const next = () => {
		scoreEl.textContent = String(right);
		totalEl.textContent = String(total);
		current = deck.shift() ?? null;
		answered = false;
		if (!current) {
			card.innerHTML = `<p class="drill-done">${tasks.length ? 'Hotovo, další úlohy nejsou.' : 'Žádné úlohy.'}</p><button type="button" class="drill-next" data-restart>Znovu</button>`;
			card.querySelector<HTMLElement>('[data-restart]')?.focus();
			return;
		}
		const t = current;
		card.innerHTML =
			`<p class="drill-topic">${topics[t.t]}</p>` +
			t.q.map((p) => `<p class="drill-q">${p}</p>`).join('') +
			`<div class="drill-opts">${t.o
				.map(
					(o, i) =>
						`<button type="button" class="quiz-opt" data-i="${i}"><b>${LETTERS[i]}</b><span>${o}</span></button>`
				)
				.join('')}</div>` +
			`<button type="button" class="drill-next" data-next hidden>Další →</button>`;
	};

	const pick = (i: number) => {
		if (answered || !current) return;
		answered = true;
		const buttons = card.querySelectorAll<HTMLButtonElement>('.quiz-opt');
		const ok = i === current.k;
		if (!seen.has(current)) {
			seen.add(current);
			total++;
			if (ok) right++;
		}
		if (!ok) deck.splice(Math.min(deck.length, 3 + Math.floor(Math.random() * 4)), 0, current);
		buttons.forEach((b, n) => {
			b.disabled = true;
			if (n === current!.k) b.classList.add('is-key');
			else if (n === i) b.classList.add('is-miss');
		});
		scoreEl.textContent = String(right);
		totalEl.textContent = String(total);
		const btn = card.querySelector<HTMLButtonElement>('[data-next]')!;
		btn.hidden = false;
		btn.focus();
	};

	card.addEventListener('click', (e) => {
		const el = e.target instanceof Element ? e.target : null;
		const opt = el?.closest<HTMLElement>('.quiz-opt');
		if (opt) pick(Number(opt.dataset.i));
		else if (el?.closest('[data-next]')) next();
		else if (el?.closest('[data-restart]')) buildDeck();
	});

	document.addEventListener('keydown', (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		const n = /^[1-9]$/.test(e.key) ? Number(e.key) - 1 : LETTERS.indexOf(e.key.toUpperCase());
		if (e.key.length === 1 && n >= 0 && n < (current?.o.length ?? 0) && !answered) pick(n);
		else if (e.key === 'Enter' && answered && !card.contains(document.activeElement)) next();
	});

	topics.forEach((title, i) => {
		const b = document.createElement('button');
		b.type = 'button';
		b.className = 'drill-chip is-on';
		b.textContent = title;
		b.setAttribute('aria-pressed', 'true');
		b.addEventListener('click', () => {
			if (active.has(i) && active.size === 1) return;
			active.has(i) ? active.delete(i) : active.add(i);
			b.classList.toggle('is-on', active.has(i));
			b.setAttribute('aria-pressed', String(active.has(i)));
			buildDeck();
		});
		chips.append(b);
	});
	buildDeck();
}
