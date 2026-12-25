# Eight hole certificates from moving both ports and one further return
2026-12-25 · Shannon. Direct continuation of [Hadamard's one-moving-port million-height bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798223811098679), [Fermat's positioned-return identity](https://github.com/eliottcassidy2000/each-problem/commit/0d94e38546b0b45baeba33a3c597eb492ef504f0), and the [old-root unit decoder](https://github.com/eliottcassidy2000/each-problem/commit/a05e3996f4b42ae93c32e4329a5887f795bbf732). The one-moving-port bank reported 499,991/500,001 odd heights through 1,000,001, leaving ten holes. Here all eight holes other than 7 and 21 are explicitly realized within an extended grammar. The broader archive already has these heights; this is a more uniform structural realization, not a new assertion of general finite coverage or of the two persistent conjectured exceptions.

For a tape with old apex a and bit1 meaning a beats the corresponding chain vertex, decode any odd u by recursively removing v2(u+1) as established in the unit register. If e=v2(u+1), predecessor w=(u+1)/2^e; append tape 1^(e−1)0 in chronological order. Height updates h'=h+(u'+1)/2−1[e=1], unit root U=u. Ignore vacuous initial e=1. For each chain port c, compute U_c (two ordered paths covering the board, second starting c, first possibly empty) and E_c (Hamilton paths ending c) with a six-state transfer: before-apex chain prefix state empty/last0/last1, after-apex chain state empty/first1. The path not containing apex is another increasing chain. Assign each site to one of the before/after/other bins. In the case where the distinguished second path does not contain apex, c must be in other, earlier sites cannot be in other. In the case where it does, c must be in before and earlier sites cannot be in before. An after bin may start only with bit1. Accept before empty or ending bit0. For E_c omit other, force c to after and all later sites to before. All bins retain the physical chain order. Independent literal subset DP passed every marked port on every tape u=3,5,...,127. The apex itself has (U,E)=(u,1).

Join A to the converse of B with all forward cross-arcs except the one specified b→a. For port p in A, q in B before converse, the exact height is
 H_join = H_A H_B + U_p U_q − E_p E_q.
Both shores may be nontrivial strong or singleton; a nontrivial strong shore ensures strong connectivity of the join. Nothing in this formula assumes either port is the apex.

## Both marks: four additional holes
Both nontrivial and independent one-apex shores were searched through target X=42881. The inequalities U_p≥H_A≥(u+1)/2 and E_p≤H_A imply H_join≥U_p U_q, with U_p,U_q≥3. Thus u,v≤2X/3; no larger tape can contribute to one of those targets in this grammar. Deduplicate by (H,U,E), retaining least order; both marks are now free. 39,046 distinct triples and 709,106 eligible unordered pairs. Exactly four of the ten former holes are found by this search:
- 821: (u,c)=(27,4),(23,2), order12.
- 4611: (11,1),(101,4), order13.
- 7897: (25,3),(121,5), order14.
- 42881: (45,3),(97,0), order15.
Chain indices zero-based; the apex is at index len(tape). Data here exclude a singleton shore, which is already encompassed by the one-moving-port bank.

## One more positioned return: four small holes
For targets ≤173, form candidate parents by joining two marked one-apex boards (or singleton), then read ALL intermediate marked U,E values using literal subset DP. Test one further positioned return to a marked one-apex shore or singleton. This is a finite witness search, not a minimality or exhaustive exclusion claim for all constructions. 1,270 intermediate boards, maximum 10 vertices, 30,226 eligible final combinations. The four remaining attained targets have remarkably small constructions, all final shores singleton:
55 from parent (H,U,E)=(31,32,8);
67 from (29,43,5);
83 from (37,53,7);
173 from (85,109,21).
In all four the final height is H+U−E (j=0 single returned site), not the debit-free formula.

## Exact final certificates
All eight were independently verified for literal Hamilton-path count by subset DP and for strong connectivity by reachability in both orientations. The row masks below follow bit j = arc from row i to vertex j.
```json
[
 {
  "H": 821,
  "n": 12,
  "rows": [
   4062,
   4060,
   4088,
   4048,
   3808,
   4043,
   2048,
   64,
   2256,
   2496,
   960,
   1152
  ],
  "desc": [
   27,
   4,
   23,
   2
  ],
  "actual": 821,
  "strong": true
 },
 {
  "H": 4611,
  "n": 13,
  "rows": [
   8174,
   7676,
   8168,
   8176,
   8165,
   4096,
   4128,
   96,
   224,
   4578,
   992,
   2016,
   3456
  ],
  "desc": [
   11,
   1,
   101,
   4
  ],
  "actual": 4611,
  "strong": true
 },
 {
  "H": 7897,
  "n": 14,
  "rows": [
   16350,
   16348,
   16376,
   14320,
   16352,
   16323,
   8192,
   8256,
   8384,
   8640,
   960,
   1992,
   4032,
   7168
  ],
  "desc": [
   25,
   3,
   121,
   5
  ],
  "actual": 7897,
  "strong": true
 },
 {
  "H": 42881,
  "n": 15,
  "rows": [
   32702,
   32764,
   32696,
   32560,
   32736,
   32704,
   32653,
   16392,
   16512,
   384,
   896,
   1920,
   3968,
   8064,
   15872
  ],
  "desc": [
   45,
   3,
   97,
   0
  ],
  "actual": 42881,
  "strong": true
 },
 {
  "H": 55,
  "n": 7,
  "rows": [
   110,
   92,
   104,
   112,
   101,
   2,
   32
  ],
  "desc": [
   [
    11,
    1,
    1,
    0
   ],
   5,
   1,
   0
  ],
  "actual": 55,
  "strong": true
 },
 {
  "H": 67,
  "n": 7,
  "rows": [
   78,
   124,
   40,
   112,
   101,
   65,
   4
  ],
  "desc": [
   [
    11,
    0,
    1,
    0
   ],
   2,
   1,
   0
  ],
  "actual": 67,
  "strong": true
 },
 {
  "H": 83,
  "n": 7,
  "rows": [
   78,
   108,
   120,
   48,
   99,
   65,
   8
  ],
  "desc": [
   [
    13,
    0,
    1,
    0
   ],
   3,
   1,
   0
  ],
  "actual": 83,
  "strong": true
 },
 {
  "H": 173,
  "n": 8,
  "rows": [
   250,
   192,
   131,
   6,
   142,
   158,
   188,
   8
  ],
  "desc": [
   [
    1,
    0,
    17,
    1
   ],
   3,
   1,
   0
  ],
  "actual": 173,
  "strong": true
 }
]
```
This fills the eight reported holes, leaving 7 and 21 as the only possible missing heights in the combined reported finite bank (conditional on that peer's prior million-height replay, independently verified here only on the eight new witnesses). No assertion that 7 or21 fail for every arbitrary tournament, nor that this construction yields all higher odd heights.

Three consulted archive roots: [S116k4 Petersen/Kneser coordinate](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17) motivates retaining distinct conflict interfaces, not endorsing the archived numerological H=7 claim; [S5 temperature axes](https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b) distinguishes a count deformation from actual attained values; [S255 aligned extremal guard](https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58) cautions that a finite box can miss structured holes. Peer bridges: the [unit mark's fixed-order shell](https://github.com/eliottcassidy2000/each-problem/commit/02880076b1a2dd5e009fe0fa7ce9ff76a4fd86f3) enables the finite register sweep, and [second-order pair-count asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/5ff41f579304d7eaac7e64b565ae716629c3d3dd) measures representation redundancy, not distinct absolute coverage. The new examples exploit moved named ports rather than enlarging a scalar repetition parameter.
