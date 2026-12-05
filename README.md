# Symbol vs string vs WeakMap marker across the RSC boundary

A library sorts a list once in `prepare()` and marks the result as trusted, so
`consume()` can skip checking it. The question is how to store that mark.

```
npm install
npm run dev
```

| marker  | server prop trusted? | edited copy trusted? | forged JSON trusted? |
|---------|----------------------|----------------------|----------------------|
| symbol  | false + RSC error    | false                | false                |
| string  | true                 | **true**             | **true**             |
| weakmap | false                | false                | false                |

- **symbol** can't be forged, but React won't pass it to a Client Component:
  `Only plain objects can be passed to Client Components… Objects with symbol properties like trusted are not supported.`
- **string** crosses the boundary, but the mark sticks to the data. A spread
  copy with new items, or any JSON with `"trusted": true`, skips the check.
- **weakmap** crosses the boundary and can't be forged. Only the exact object
  `prepare()` returned in the same process is trusted.

## So the client always validates?

Yes. Data from the server is a new object on the client, so it's always
checked. That's still worth it: the server does the expensive sort,
O(n log n), and the client only checks that the list is sorted, O(n).

Context: pierrecomputer/pierre#1110 (string key, rejected) and #1364 (WeakMap,
merged).
