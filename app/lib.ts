export type Marker = "symbol" | "string" | "weakmap";
export type List = { items: string[] };

const SYMBOL = Symbol("trusted");
const trusted = new WeakSet<List>();

export const prepare = {
  symbol: (items) => ({ items, [SYMBOL]: true }),
  string: (items) => ({ items, trusted: true }),
  weakmap: (items) => {
    const list = { items };
    trusted.add(list);
    return list;
  },
} satisfies Record<Marker, (items: string[]) => List>;

export const isTrusted = {
  symbol: (list) => SYMBOL in list,
  string: (list) => "trusted" in list,
  weakmap: (list) => trusted.has(list),
} satisfies Record<Marker, (list: List) => boolean>;
