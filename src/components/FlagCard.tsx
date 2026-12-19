import { flagUrl } from "../lib/flags";
import type { Flag } from "../lib/game";

type FlagCardProps = {
  flag: Flag;
  onPick: (code: string) => void;
  disabled: boolean;
};

/** One flag as a real button, labelled with the country name. */
export function FlagCard({ flag, onPick, disabled }: FlagCardProps) {
  return (
    <button type="button" className="card" onClick={() => onPick(flag.code)} disabled={disabled}>
      {/* alt is empty because the name below already labels the button for screen readers. */}
      <img
        src={flagUrl(flag.code, 160)}
        srcSet={`${flagUrl(flag.code, 160)} 1x, ${flagUrl(flag.code, 320)} 2x`}
        alt=""
      />
      <span>{flag.name}</span>
    </button>
  );
}
