// Task cards (```uloha, markdown/quiz-html.ts): a click marks the chosen option green when it is the key,
// red when not (and shows the key in green); the card is then locked. The score of the page is kept only
// in the page — nothing is stored.
export function initQuiz(): void {
	document.querySelectorAll<HTMLElement>('.quiz').forEach((card) => {
		card.addEventListener('click', (e) => {
			const btn = e.target instanceof Element ? e.target.closest<HTMLButtonElement>('.quiz-opt') : null;
			if (!btn || card.classList.contains('is-done')) return;
			card.classList.add('is-done');
			const key = card.dataset.answer;
			const buttons = card.querySelectorAll<HTMLButtonElement>('.quiz-opt');
			card.classList.add(btn.dataset.letter === key ? 'is-right' : 'is-wrong');
			for (const b of buttons) {
				b.disabled = true;
				if (b.dataset.letter === key) b.classList.add('is-key');
				else if (b === btn) b.classList.add('is-miss');
			}
			card.querySelector<HTMLElement>('.quiz-why')?.removeAttribute('hidden');
		});
	});
}
