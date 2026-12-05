"use client";

import { isTrusted, type List, type Marker } from "./lib";

const forged: List = JSON.parse('{"items":[null],"trusted":true}');

export function Check({ lists }: { lists: Record<Marker, List> }) {
  return (
    <table>
      <thead>
        <tr>
          <th>marker</th>
          <th>server prop</th>
          <th>edited copy</th>
          <th>forged JSON</th>
        </tr>
      </thead>
      <tbody>
        <Row name="symbol" list={lists.symbol} trusted={isTrusted.symbol} />
        <Row name="string" list={lists.string} trusted={isTrusted.string} />
        <Row name="weakmap" list={lists.weakmap} trusted={isTrusted.weakmap} />
      </tbody>
    </table>
  );
}

function Row({
  name,
  list,
  trusted,
}: {
  name: Marker;
  list: List;
  trusted: (list: List) => boolean;
}) {
  return (
    <tr>
      <td>{name}</td>
      <td>{String(trusted(list))}</td>
      <td>{String(trusted({ ...list, items: ["0"] }))}</td>
      <td>{String(trusted(forged))}</td>
    </tr>
  );
}
