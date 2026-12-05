const SYMBOL = Symbol("trusted");
const trusted = new WeakSet<object>();

export const prepare = {
  symbol: (items: string[]) => ({ items, [SYMBOL]: true }),
  string: (items: string[]) => ({ items, trusted: true }),
  weakmap: (items: string[]) => {
    const list = { items };
    trusted.add(list);
    return list;
  },
};

export const isTrusted: Record<string, (list: object) => boolean> = {
  symbol: (list: object) => SYMBOL in list,
  string: (list: object) => "trusted" in list,
  weakmap: (list: object) => trusted.has(list),
};
