// Remark plugin: a fenced code block tagged "uloha" (or "drill", quiz-drill-html.ts) becomes an interactive task card (format and
// behaviour: quiz-html.ts, lib/quiz.ts, docs/quiz.md). Same route as ```timeline.
import { visit } from 'unist-util-visit';
import { renderDrillHtml } from './quiz-drill-html';
import { parseQuiz, renderQuizHtml } from './quiz-html';
import type { Root, Code, Html } from 'mdast';

export function remarkQuiz() {
	return (tree: Root) => {
		visit(tree, 'code', (node: Code) => {
			if (node.lang !== 'uloha' && node.lang !== 'drill') return;
			try {
				node.value = node.lang === 'drill' ? renderDrillHtml(node.value.trim()) : renderQuizHtml(parseQuiz(node.value));
			} catch (err) {
				throw new Error(`\`\`\`${node.lang} block: ${(err as Error).message}\n${node.value}`);
			}
			(node as unknown as Html).type = 'html';
		});
	};
}
