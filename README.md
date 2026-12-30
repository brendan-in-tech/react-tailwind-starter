# React + Tailwind Starter

**React 18, TypeScript, Vite and Tailwind CSS with one page to replace.**

<p align="center"><img src="docs/screenshot.png" width="760" alt="The starter page you replace"></p>

```bash
git clone https://github.com/brendan-in-tech/react-tailwind-starter.git my-app
cd my-app
npm ci
npm run dev
```

Open <http://localhost:5173> and edit `src/App.tsx`. Changes show without a reload.

## What is in it

| Path | What it is |
|---|---|
| `src/App.tsx` | The page: a counter button |
| `src/components/Player/Player.tsx` | An example component |
| `src/utils/` | Formatting and helper functions |
| `tailwind.config.js` | Tailwind settings |
| `vite.config.ts` | Vite settings |

## Commands

| Command | State today |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Fails: `src/App.tsx` imports `React` without using it. Delete line 1 and it builds |
| `npm run lint` | Fails: there is no ESLint configuration file |
| `npm run preview` | Serves a finished build |

## Before you start a project from it

`node_modules` is committed, so the clone is large. To remove it from Git:

```bash
echo node_modules >> .gitignore
git rm -r -q --cached node_modules
```

## License

No `LICENSE` file yet. The previous README said MIT.
