# flagnesia

**A flag frenzy for your memory.**

flagnesia is a memory game played with the flags of the world. Click every flag exactly once.
After each click the board shuffles, so you have to remember *which* flags you picked, not
*where* they were. Click a flag you already picked and your run is over.

> **Status:** in progress. The repo is set up; the game engine is next.

## How to play

1. Pick a difficulty: 8, 12 or 16 flags.
2. Click a flag you haven't clicked yet. Your score goes up by one and the board shuffles.
3. Click every flag once to win. Click one twice and the run ends.
4. Your best score for each difficulty is saved in your browser.

## Planned features

- [ ] A fair shuffle (Fisher–Yates), tested to show every order is equally likely
- [ ] Game rules as small, pure TypeScript functions with unit tests
- [ ] Flags and country names from [flagcdn](https://flagcdn.com), a free API with no key
- [ ] Difficulty levels and a best score saved per level
- [ ] Keyboard-friendly, works on phones
- [ ] Deployed on Vercel's free plan, with tests run on every push

## Tech stack

- **Language:** TypeScript
- **UI:** React, built with Vite
- **Tests:** Vitest and React Testing Library
- **Data:** flagcdn (country names and flag images)
- **Hosting:** Vercel (free plan)

## Run it locally

Coming on Day 1.

## Screenshots

Coming soon.

## License

[MIT](LICENSE)
