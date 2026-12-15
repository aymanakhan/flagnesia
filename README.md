# flagnesia

**A flag frenzy for your memory.**

flagnesia is a memory game played with the flags of the world. Click every flag exactly once.
After each click the board shuffles, so you have to remember _which_ flags you picked, not
_where_ they were. Click a flag you already picked and your run is over.

> **Status:** in progress. The fair shuffle is built and tested; the game rules are next.

## How to play

1. Pick a difficulty: 8, 12 or 16 flags.
2. Click a flag you haven't clicked yet. Your score goes up by one and the board shuffles.
3. Click every flag once to win. Click one twice and the run ends.
4. Your best score for each difficulty is saved in your browser.

## Planned features

- [x] A fair shuffle (Fisher–Yates), tested to show every order is equally likely
- [ ] Game rules as small, pure TypeScript functions with unit tests
- [ ] Flags and country names from [flagcdn](https://flagcdn.com), a free API with no key
- [ ] Difficulty levels and a best score saved per level
- [ ] Keyboard-friendly, works on phones
- [ ] Deployed on Vercel's free plan, with tests run on every push

## Why a fair shuffle matters

The board reshuffles after every click, so the shuffle runs more than anything else in the game.
A popular one-liner, `array.sort(() => Math.random() - 0.5)`, looks random but isn't: sorting
algorithms expect consistent answers, and coin-flip answers make some orders far more likely than
others. In Chrome, it leaves three items in their original order about 37% of the time instead of
1 in 6.

flagnesia uses the [Fisher–Yates shuffle](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle)
instead ([`src/lib/shuffle.ts`](src/lib/shuffle.ts)). It makes one pass over the array, and a test
shuffles three items 60,000 times to check that all six orders come up equally often.

## Tech stack

- **Language:** TypeScript
- **UI:** React, built with Vite
- **Tests:** Vitest (React Testing Library planned)
- **Data:** flagcdn (country names and flag images)
- **Hosting:** Vercel (free plan)

## Run it locally

Requires [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
npm install
npm run dev        # start the game at http://localhost:5173
npm test           # run the tests
npm run format     # format the code with Prettier
```

## Project structure

```
src/
  main.tsx              starts React
  App.tsx               the page (a placeholder for now)
  lib/shuffle.ts        Fisher–Yates shuffle
  lib/shuffle.test.ts   its tests
```

## Screenshots

Coming soon.

## License

[MIT](LICENSE)
