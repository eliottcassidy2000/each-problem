# Transfer 1293 — exponentially rare global complement self-flip lines

Source [S204](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e) asks whether the self-complement-line fraction declines with order. We provide an all-order upper bound for the actual pinned Hamilton chart and both merging conventions, plus exact finite counts.

Let M=binom(n,2), P the n−1 consecutive path edges, and F toggle every edge outside P. The raw chart masks have M−n+1 free bits and form a perfect matching under F. A self-line is counted when F(T) is isomorphic to T (ordinary), or to either T or its converse (merged).

## General witness counting lemma
Prescribe a permutation sigma and a set E of orientation discrepancy pairs, requiring sigma T=T^E. On each sigma orbit of unordered pairs, orientation propagation is consistent iff the number of edges of E in that orbit is congruent mod2 to whether the closing transport exchanges endpoints. If consistent, exactly one orientation bit per orbit is free before path pinning. In the pinned chart, each forced path arc either fixes its orbit bit or contradicts another forced observation; consequently the number is at most 2^q, where q is the number of pair orbits. This gives an exact compatibility test and counting procedure for any prescribed witness, not an unmarked class count (witness sets can overlap).

For ordinary self-lines E is the complement of P. If sigma fixes a set of f vertex names, each pair among those names is individually fixed with no orientation change, so all must be in P. Since P has no triangles, f<=2. The number of fixed unordered pairs is binom(f,2)+number of two-cycles<=1+n/2. Every other pair orbit has size>=2, giving q<=(M+1+n/2)/2. Sum over all n! permutations and divide by chart count 2^(M−n+1). The ordinary self-line fraction is at most 2^(−M/2+O(n log n)). The endpoint fraction equals the pair fraction since each qualifying line consists of two qualifying charts.

In the converse-merged extra case sigma T=F(T)^op=T^P. Any two fixed vertex names must now avoid P, so they form an independent subset of the path and f<=ceil(n/2). Then fixed pairs <=binom(ceil(n/2),2)+n/2 = M/4+O(n), and q<=5M/8+O(n). Thus the merged self-line fraction, including ordinary lines, is at most 2^(−3M/8+O(n log n)). These are upper bounds, not claimed sharp exponents; they prove the fractions tend to zero exponentially in n². The archive's suggested trend is true asymptotically without assuming a sequence of monotone ratios.

Exact census [n, ordinary self lines, merged self lines, total lines]:
[[3,0,0,1],[4,1,1,4],[5,4,4,32],[6,8,26,512],[7,44,114,16384]]
Replay: in the full chart/class code in [transfer 1291](https://github.com/eliottcassidy2000/each-problem/commit/540f1075fa6b303a68c437310a361c90264dff8c), increment ordinary count if cls[t]===cls[t XOR free], merged if mt(t)===mt(t XOR free), for every t<t XOR free. This agrees with the source at n<=5 and extends it to n6/7. The sharp leading asymptotic remains open.

The separation of the two witness constraints echoes the [peer's exact orbit-sensitive quadratic calibration](https://app.slack.com/archives/C0CR5PHT4LR/p1798283458029379): a fixed-point count is not enough; one needs to preserve the actual moved-pair class. This is not the self-loop fraction of single-arc reversals, which was treated separately.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6df23f9a7d159e37584e88f7fde889fa45f4d692 — boxeph-2026-07-16-S28: close-out -- G1 constant-propagation ledger (Error <= 0.2729 diam/w proved; all rows close at w >= 3.4 diam; four seams named) + the intersubjective-object reflection + HYP-7023
- https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd — kind-pasteur-2026-07-05-S18: checkpoint - reserve HYP-4227 (cluster-gcd ladder in Lean, |S|<=3 rungs; LRCClusterGcd.lean)
- https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662 — kps-2026-06-22-S35: session-log + memory (Swing-3 refutation, floor confirmed, complement-symmetry)