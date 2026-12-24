// Turns tokens/tokens.json into src/tokens.css. Change the json, never the css.
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));

const lines = (theme) =>
  Object.entries(tokens).flatMap(([group, items]) =>
    Object.entries(items)
      .filter(([, token]) => theme === 'light' || token.dark)
      .map(([name, token]) => `  --${group}-${name}: ${token.value ?? token[theme]};`),
  );

writeFileSync(
  new URL('../src/tokens.css', import.meta.url),
  `/* Made from tokens/tokens.json by "npm run tokens". Do not change this file. */
:root {
  color-scheme: light;
${lines('light').join('\n')}
}

[data-theme='dark'] {
  color-scheme: dark;
${lines('dark').join('\n')}
}
`,
);
