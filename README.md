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

| Script           | What it does            |
| ---------------- | ----------------------- |
| `pnpm typecheck` | Type-checks the project |
| `pnpm test`      | Runs the tests          |
| `pnpm build`     | Type-checks and builds  |

## The scenario

You have just joined the team that owns this checkout page. It was built quickly, by several people, and it mostly works. The team wants to add features to it.

We wrote this code for the interview, and it is deliberately imperfect, the way inherited code usually is. Not everything is wrong, and part of the exercise is telling the two apart.

## What we will do

The hands-on part takes 35 to 40 minutes:

| Step       | Time   | What happens                                                                                           |
| ---------- | ------ | ------------------------------------------------------------------------------------------------------ |
| 1. Read    | 10 min | You read the code on your own, and run the page if you like.                                           |
| 2. Discuss | 10 min | We talk about how it is built: what you see as its biggest problems, and what you would do about them. |
| 3. Fix     | 8 min  | Pick one of the problems you raised and fix it, or make a start on it.                                 |
| 4. Build   | 10 min | We give you a small feature to add, and a second one if there is time.                                 |

You are not expected to finish everything, or to find everything. We care more about how you decide than how much you type, so talk us through your thinking.

For the reading and the discussion, please work without AI tools: we want to hear how you read code. From the fix step onwards, work the way you normally do, including any AI tools you normally use.

## Things to know

- The same page serves more than one store. In production the store comes from the hostname. Locally you pick it with a query string: `/?portal=summit` (the default) or `/?portal=harbor`.
- Everything under `src/api` is a fake, in-memory backend. Treat it as the server: read it to learn the contract, but you should not need to change it unless we say so. Refreshing the page resets its data.
- Each API call is logged to the browser console, since nothing shows up in the network tab.
- Promo codes you can try: `WELCOME10` and `SAVE20`.
- Stack: React 19, TypeScript, Vite and Vitest. Testing Library and jsdom are set up, so component tests work out of the box. You may add libraries if you can say why.

## Before the interview

Please make sure the app installs and runs on your machine. You are welcome to read the code beforehand, but you don't need to prepare anything.
