import type { Flag } from "../lib/game";
import { FlagCard } from "./FlagCard";

type BoardProps = {
  flags: readonly Flag[];
  onPick: (code: string) => void;
  disabled: boolean;
};

/** The grid of flags, in the board's current (shuffled) order. */
export function Board({ flags, onPick, disabled }: BoardProps) {
  return (
    <ul className="board">
      {flags.map((flag) => (
        // The key is the flag's code, not its position, so React moves each card when the
        // board shuffles instead of redrawing every slot with a different flag.
        <li key={flag.code}>
          <FlagCard flag={flag} onPick={onPick} disabled={disabled} />
        </li>
      ))}
    </ul>
  );
}
