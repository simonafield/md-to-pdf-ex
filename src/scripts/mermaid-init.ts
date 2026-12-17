declare const mermaid: {
	initialize(options: { startOnLoad: boolean }): void;
	run(): Promise<void>;
};

mermaid.initialize({ startOnLoad: false });
(async () => {
	await mermaid.run();
})();
