# Fastest Nested JSON Flattener to Dotted CSV

![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/akdeaso/json-flattener-v2/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/akdeaso/json-flattener-v2/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce): flatten a JSON array of nested objects into a deterministic dotted-column CSV table, least CPU time wins.

`main.ts` is a 20-byte CommonJS trampoline into `a.cjs` (zero dependencies, Node standard library only). The flattener scans the raw input bytes instead of building a JSON.parse object graph: column paths live in a hash-table trie keyed by raw key ranges (escaped keys are hashed by their decoded code units without allocating a string), cells are stored flat as input byte ranges in typed arrays, numbers and arrays are copied as their canonical input text, and rows are emitted into one preallocated Buffer with comma-gap fills, choosing monotonic, dense rank-indexed, or sparse sorted emission per row. No UTF-8 decode/encode round-trip for plain cells.
