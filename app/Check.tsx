"use client";

import { isTrusted } from "./lib";

type Name = keyof typeof isTrusted;

// Untrusted input, e.g. from fetch or localStorage.
const forged = JSON.parse('{"items":[null],"trusted":true}');

export function Check({ lists }: { lists: Record<Name, { items: string[] }> }) {
  return (
    <table>
      <thead>
        <tr>
          <th>marker</th>
          <th>server prop trusted?</th>
          <th>edited copy trusted?</th>
          <th>forged JSON trusted?</th>
        </tr>
      </thead>
      <tbody>
        {(Object.keys(isTrusted) as Name[]).map((name) => {
          const check = isTrusted[name];
          const list = lists[name];
          const edited = { ...list, items: [...list.items, "0"] };
          return (
            <tr key={name}>
              <td>{name}</td>
              <td>{String(check(list))}</td>
              <td>{String(check(edited))}</td>
              <td>{String(check(forged))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
