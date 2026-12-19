import { useReducer } from "react";
import { pickFlags } from "../lib/flags";
import { type Flag, score, startGame } from "../lib/game";
import { gameReducer } from "../lib/gameReducer";
import { Board } from "./Board";

const BOARD_SIZE = 12;

type GameProps = { countries: readonly Flag[] };

/** One game: picks flags from all the countries, then sends each click to the reducer. */
export function Game({ countries }: GameProps) {
  const [game, dispatch] = useReducer(gameReducer, countries, (all) =>
    startGame(pickFlags(all, BOARD_SIZE)),
  );

  function newGame() {
    dispatch({ type: "newGame", flags: pickFlags(countries, BOARD_SIZE) });
  }

  const message = {
    playing: "Pick a flag you haven't picked yet.",
    won: `You remembered all ${BOARD_SIZE} flags!`,
    lost: "You picked that flag already. Game over.",
  }[game.status];

  return (
    <>
      <div className="bar">
        <p className="scores">
          Score: <b>{score(game)}</b> / {game.board.length} · Best: <b>{game.best}</b>
        </p>
        <button type="button" onClick={newGame}>
          {game.status === "playing" ? "New game" : "Play again"}
        </button>
      </div>
      <p role="status" className={`status ${game.status}`}>
        {message}
      </p>
      <Board
        flags={game.board}
        onPick={(code) => dispatch({ type: "pick", code })}
        disabled={game.status !== "playing"}
      />
    </>
  );
}
