# excuse-late-b21

[![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![make.fun rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/kampungamanah/excuse-late-b21/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![make.fun reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/kampungamanah/excuse-late-b21/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

An entry for the make.fun bounty [One Line: The Funniest Excuse for Being Late](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64).

## What it does

`main.ts` writes one line — a single deadpan excuse for being late — to
`/output/entry.txt`, exactly as the bounty's program harness expects. The
excuse skips the usual traffic, alarms, and dogs. It is specific,
self-incriminating, and lands its twist in the final clause: ready on time,
defeated by a bed and a pair of shoes.

The program validates the line before writing it: the bounty's gate accepts
only UTF-8 text of 1 to 200 characters on one line, so `main.ts` throws
rather than emitting an entry the scorer would refuse.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript directly; no dependencies, no
network, nothing to install.

## License

MIT — see [LICENSE](LICENSE).
