"use client";

import { isTrusted, markers, type List, type Marker } from "./lib";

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
        {markers.map((name) => {
          const trusted = isTrusted[name];
          const list = lists[name];
          return (
            <tr key={name}>
              <td>{name}</td>
              <td>{String(trusted(list))}</td>
              <td>{String(trusted({ ...list, items: ["0"] }))}</td>
              <td>{String(trusted(forged))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
