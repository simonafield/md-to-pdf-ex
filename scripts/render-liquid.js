const fs = require('node:fs');
const path = require('node:path');
const { Liquid } = require('liquidjs');

async function main() {
    const markdownPath = process.argv[2];
    if (!markdownPath) {
        throw new Error('Usage: node scripts/render-liquid.js <markdown-file>');
    }

    const absoluteMarkdownPath = path.resolve(markdownPath);
    const root = path.dirname(absoluteMarkdownPath);
    const markdown = fs.readFileSync(absoluteMarkdownPath, 'utf8');
    const engine = new Liquid({ root });

    engine.registerFilter('readfile', (filename) => {
        const absoluteFilePath = path.resolve(root, filename);
        const relativeFilePath = path.relative(root, absoluteFilePath);
        if (relativeFilePath.startsWith('..') || path.isAbsolute(relativeFilePath)) {
            throw new Error(`File path must stay within the Markdown directory: ${filename}`);
        }

        return fs.readFileSync(absoluteFilePath, 'utf8');
    });

    process.stdout.write(await engine.parseAndRender(markdown));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
