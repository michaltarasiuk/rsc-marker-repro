import { Check } from "./Check";
import { prepare } from "./lib";

export default function Page() {
  const items = ["a", "b"];
  return (
    <Check
      lists={{
        symbol: prepare.symbol(items),
        string: prepare.string(items),
        weakmap: prepare.weakmap(items),
      }}
    />
  );
}
