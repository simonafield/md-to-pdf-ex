declare function renderMathInElement(element: HTMLElement, options: {
	delimiters: Array<{
		left: string;
		right: string;
		display: boolean;
	}>;
}): void;

renderMathInElement(document.body, {
	delimiters: [
		{ left: '$$', right: '$$', display: true },
		{ left: '$', right: '$', display: false },
	],
});
