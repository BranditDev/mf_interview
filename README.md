# mf_interview

A small checkout page for a fictional company store, used for our hands-on front-end interview.

## Setup

You need Node 22.12 or newer (we use Node 24) and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

The app runs at http://localhost:5173.

npm 11 or newer also works (`npm install`, then `npm run dev`). npm 10 fails during install, so use pnpm if that is what you have.

Other scripts:

| Script           | What it does              |
| ---------------- | ------------------------- |
| `pnpm typecheck` | Type-checks the project   |
| `pnpm test`      | Runs the tests            |
| `pnpm build`     | Type-checks and builds    |

## The scenario

You have just joined the team that owns this checkout page. It was built quickly, by several people, and it mostly works. Customers have reported a few problems, and the team wants to add features to it.

Some of the problems in this code are there on purpose. Not everything is wrong, and part of the exercise is telling the two apart.

## What we will do

The hands-on part takes 35 to 40 minutes:

| Step | Time | What happens |
| ---- | ---- | ------------ |
| 1. Read | 8 min | You read the code and use the page on your own. We stay quiet. |
| 2. Feedback | 10 min | Tell us what you found. Sort it into what you would block, what you would fix soon, and what you would leave alone. |
| 3. Fix | 10 min | Pick what matters most and fix it. |
| 4. Build | 10 min | We give you a small feature to add. |

You are not expected to finish everything, or to find everything. We care more about how you decide than how much you type, so talk us through your thinking.

Work the way you normally do, including any AI tools you normally use.

## Things to know

- The same page serves more than one store. In production the store comes from the hostname. Locally you pick it with a query string: `/?portal=summit` (the default) or `/?portal=harbor`.
- Everything under `src/api` is a fake, in-memory backend. Treat it as the server: read it to learn the contract, but you should not need to change it unless we say so. Refreshing the page resets its data.
- Each API call is logged to the browser console, since nothing shows up in the network tab.
- Promo codes you can try: `WELCOME10` and `SAVE20`.
- Stack: React 19, TypeScript, Vite and Vitest. Testing Library and jsdom are set up, so component tests work out of the box. You may add libraries if you can say why.

## Before the interview

Please make sure the app installs and runs on your machine. You are welcome to read the code beforehand, but you don't need to prepare anything.
