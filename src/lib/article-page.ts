// Behaviour of a topic page (article.topic): folding rails, formulas that fit, the formula rail,
// the table of contents that follows the reading and the subject rail scrolled to the open topic.
import { initQuiz } from './quiz';
import { buildFormulaRail, markFitting, SLACK } from './rail-formulas';

// Below the three-column breakpoint each rail collapses behind its own button. A button + class
// rather than <details>: the rails must be plainly visible (and not collapsible) on desktop, and a
// <details> can't be forced open from CSS across browsers.
// On a phone both rails are sheets over the page, opened from the bottom dock (a toggle names its
// rail by selector, `data-rail-toggle=".rail-nav"`, when it sits outside it): a sheet closes on a jump
// within the page, on Escape and on a tap beside it, and the page under it does not scroll.
function railToggles(): void {
	const phone = window.matchMedia('(max-width: 1023.98px)');
	const all = Array.from(document.querySelectorAll<HTMLElement>('[data-rail-toggle]'));
	const owner = (t: HTMLElement) =>
		t.dataset.railToggle ? document.querySelector(t.dataset.railToggle) : t.closest('.rail');
	document.querySelectorAll<HTMLElement>('.rail').forEach((rail) => {
		const toggles = all.filter((t) => owner(t) === rail);
		const body = rail.querySelector<HTMLElement>('.rail-body');
		if (!toggles.length || !body) return;
		const set = (open: boolean) => {
			rail.classList.toggle('is-open', open);
			for (const t of toggles) t.setAttribute('aria-expanded', String(open));
			document.body.classList.toggle('sheet-open', document.querySelector('.rail.is-open') !== null);
			// the subject index opens at the topic being read, not at the subject's first topic
			const current = open ? body.querySelector('.is-current') : null;
			if (current)
				body.scrollTop +=
					current.getBoundingClientRect().top - body.getBoundingClientRect().top - body.clientHeight / 3;
		};
		for (const t of toggles) t.addEventListener('click', () => set(!rail.classList.contains('is-open')));
		body.addEventListener('click', (e) => {
			if (phone.matches && e.target instanceof Element && e.target.closest('a[href^="#"]')) set(false);
		});
		document.addEventListener('keydown', (e) => {
			if (phone.matches && e.key === 'Escape' && rail.classList.contains('is-open')) set(false);
		});
		document.addEventListener('click', (e) => {
			const t = e.target;
			if (!phone.matches || !rail.classList.contains('is-open') || !(t instanceof Node)) return;
			if (!body.contains(t) && !toggles.some((tg) => tg.contains(t))) set(false);
		});
	});
}

// A card of a formula sheet (```formulas) that is a little too wide for its column — on a phone, or
// between the two column layouts — shrinks its formula (down to ~0.78×) rather than scrolling it;
// only a formula far wider than the card keeps its scrollbar.
function fitCards(root: ParentNode): void {
	root.querySelectorAll<HTMLElement>('.formula-card .math-display').forEach((el) => {
		el.style.fontSize = '';
		if (el.scrollWidth - el.clientWidth <= SLACK) return;
		const base = parseFloat(getComputedStyle(el).fontSize);
		for (let f = 0.96; f > 0.77; f -= 0.04) {
			el.style.fontSize = (base * f).toFixed(1) + 'px';
			if (el.scrollWidth - el.clientWidth <= SLACK) return;
		}
	});
}

function fittingFormulas(article: HTMLElement): void {
	const refit = () => {
		fitCards(article);
		markFitting(article);
	};
	refit();
	let frame = 0;
	window.addEventListener('resize', () => {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(refit);
	});
	document.fonts?.ready.then(refit);
}

// The table of contents marks the section being read: the last heading whose top has passed the
// middle of the screen, where a jump to it lands (centredJumps in site-chrome.ts) — a plain scroll read, which behaves predictably around short sections where
// IntersectionObserver ratios flap.
function tocSpy(): void {
	const toc = document.querySelector('[data-toc]');
	if (!toc) return;
	const pairs = Array.from(toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
		.map((link) => ({ link, target: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
		.filter((p): p is { link: HTMLAnchorElement; target: HTMLElement } => p.target !== null);
	if (!pairs.length) return;

	let active: HTMLAnchorElement | null = null;
	const dockLabel = document.querySelector('[data-dock-current]');
	const sync = () => {
		const cutoff = window.innerHeight / 2 + 2;
		let current = pairs[0];
		for (const p of pairs) {
			if (p.target.getBoundingClientRect().top <= cutoff) current = p;
			else break;
		}
		// at the very bottom the last headings can never reach the cutoff — the last one is what's read
		const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
		if (atBottom) current = pairs[pairs.length - 1];
		if (current.link === active) return;
		active?.classList.remove('is-active');
		current.link.classList.add('is-active');
		active = current.link;
		if (dockLabel) dockLabel.textContent = current.link.textContent;
	};
	let ticking = false;
	window.addEventListener(
		'scroll',
		() => {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(() => {
				sync();
				ticking = false;
			});
		},
		{ passive: true }
	);
	sync();
}

// Scrolls the subject rail itself to the open topic, never scrollIntoView(): that may also nudge
// ancestor scroll containers (the page included) and yank the reader from the top of the article.
function centreCurrentTopic(): void {
	const rail = document.querySelector<HTMLElement>('[data-subject-rail]');
	const current = rail?.querySelector('.is-current');
	if (!rail || !current || rail.scrollHeight <= rail.clientHeight) return;
	const railBox = rail.getBoundingClientRect();
	const itemBox = current.getBoundingClientRect();
	rail.scrollTop += itemBox.top - railBox.top - (rail.clientHeight - itemBox.height) / 2;
}

export function initArticlePage(): void {
	const article = document.querySelector<HTMLElement>('article.topic');
	if (!article) return;
	railToggles();
	fittingFormulas(article);
	buildFormulaRail(article);
	initQuiz();
	tocSpy();
	centreCurrentTopic();
}
