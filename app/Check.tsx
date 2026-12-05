"use client";

import { isTrusted } from "./lib";

const forged = JSON.parse('{"items":[null],"trusted":true}');

export function Check({
  lists,
}: {
  lists: Record<string, { items: string[] }>;
}) {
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
        {Object.entries(lists).map(([name, list]) => {
          const trusted = isTrusted[name];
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
