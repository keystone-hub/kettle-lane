# Kettle Lane

- Pages are built from `@kettle-lane/ui`. Read the comment above a component before you use it: those are its rules. The rules for every page are in `packages/ui/docs/Rules.mdx`, how we sound is in `Voice.mdx`.
- Change a value in `packages/ui/tokens/tokens.json`, never in `tokens.css`: that file is made by `npm run tokens`.
- A component has its styles in `packages/ui/src/styles.css`, its story next to it, and is exported from `index.ts`.
- `site/src/site.css` only holds how parts stand next to each other.
- Run `npm run check` and `npm run build` before you open a pull request.
- Work on a branch. Never push to `main`.
