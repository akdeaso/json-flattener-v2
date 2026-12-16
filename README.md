# Fastest Nested JSON Flattener to Dotted CSV

![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/akdeaso/json-flattener-v2/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/akdeaso/json-flattener-v2/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce): flatten a JSON array of nested objects into a deterministic dotted-column CSV table, least CPU time wins.

`main.ts` is a 20-byte CommonJS trampoline into `a.cjs` (zero dependencies, Node standard library only). The flattener scans the raw input text instead of building a JSON.parse object graph: column paths are cached in a trie so dotted keys and nested paths share one column, cells are stored flat as id/cell pairs, numbers and arrays are copied as their canonical input text, and rows are emitted as comma-gap runs when their ranks are monotonic, dense fill+join or sparse sort otherwise, with a single pieces join for the whole table.
