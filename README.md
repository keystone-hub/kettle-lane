# Kettle Lane

The website and design system of a tool library where neighbours borrow tools. Kettle Lane does not exist: everything in here is made up, to practise with.

| Folder | What is in it |
| --- | --- |
| `packages/ui/tokens/tokens.json` | Colours, type, space, shape and motion |
| `packages/ui/src` | The components, each with its rules, its story and its styles |
| `packages/ui/docs` | The rules, the voice and the tokens, as pages in Storybook |
| `site/src/pages` | The pages of the website |

## Run it

You need Node 22.22 or newer.

```
npm install
npm run dev          # the website
npm run storybook    # the components
npm run check        # types and tests
npm run build        # both, into dist
```

After every change in `main`, GitHub puts the website online, with Storybook in the folder `/storybook/`. For that, choose GitHub Actions once under Settings, Pages.
