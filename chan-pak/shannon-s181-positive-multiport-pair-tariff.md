# S181: exact positive pair tariff for multiport bad joins

2026-12-24 • proved all orders, finite exact audit. Source: [S181](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S181.md), [transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md). The archive supplies the named H=512425 physical +4 return and its defect3690, not a closed ternary digit grammar.

## Theorem: a positive, three-register seam

For distinct vertices u,v of a tournament B, let J(u,v) count ordered spanning pairs of nonempty disjoint directed paths with first ending at u, second starting at v. Let C=B−{u,v}, H(empty)=1. Put a(x)=[x→u], b(x)=[x→v]. Append virtual boundary readings (a,b)=(1,1) at the left and (0,0) at the right of every Hamilton path of C.

For an ordered two-slot spanning split of C with both slots nonempty, write x for the left end, y for the right start; let its weight be the number of such splits with those named endpoints. Define R as the sum over splits with x→y of the weight times
`(1-a(x))b(y)+(1-b(x))a(y)`.
Define B_gap as the sum over splits with y→x of the weight times
`a(x)(1-b(y))+b(x)(1-a(y))`.

Then
```
J(u,v)+J(v,u) = 2H(C) + R + B_gap.
```

Proof: regard each pair of paths as a single word with an artificial adjacent block (u,v) or (v,u). Remove the block; the exterior is an ordered pair of paths of C, possibly empty on one side. The possible insertions on a split x|y are exactly a(x)(1-b(y)) and b(x)(1-a(y)). If the gap is forward (or at either boundary), concatenating the exterior gives a Hamilton path of C. Along such a path the two staggered binary chains alternate between the a and b readings. They each start at 1 and finish at 0. Total downcrossings minus upcrossings is two. Their downcrossings are the actual insertions, and upcrossings are exactly R; boundary upcrossings vanish. A backward gap cannot be concatenated, and contributes precisely B_gap instead. These two families exhaust the split without double counting. For C empty the two singleton orders directly give 2. No Hamilton-path count or gap is inferred from scalar shore data.

In particular the pair tariff is at least 2H(B−{u,v}), positive even when B is not strong. Equality iff both nonnegative supplements vanish. The bound is sharp already in a directed triangle. It is even: reversal of uv changes H(B) by J(v,u)−J(u,v) (the paths not using the edge are unchanged), and Rédei's oddness theorem makes that difference even.

For any nonempty port set W, S181's J_W therefore has the exact sum over unordered pairs of these three registers, with
```
J_W >= 2 Σ_{u<v∈W} H(B−{u,v}) >= |W|(|W|−1).
J_(W∪{z})−J_W >= 2 Σ_{u∈W} H(B−{u,z}).
```
Consequently for **every nonempty prefix A**, its root defect H(A)J_W is zero iff W is singleton. Port growth cannot cancel defect. The intercept h−J_W is strictly decreasing under any nontrivial port growth, and all marginal losses are increasing (strict positive pair interactions). If a target branch requires c', a necessary budget is Σ_{pairs}2H(B−pair)≤h−c'. Thus the actual port set can be searched as a weighted clique packing under a hard integer budget before computing the full endpoint responses. This is stronger than keeping J as an undifferentiated scalar. It does not exclude internal suffix edits or root-changing constructions.

## The actual named candidate

Full source rows from S181 [candidate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/multiport/candidate.json). Independent subset DP on the fourteen-name suffix gives H=18583. Delete the actual ports 4,21: H(C)=185. The exact decomposition is
```
3690 = 370 + 559 + 2761
       mandatory  forward rise  backward gap
```
So an observer retaining only ordinary Hamilton paths after removing the two ports misses the majority of actual defect. A pair's directional imbalance cannot substitute for the positive tariff. Order of names and E(2) responses:
```
1,2,4,6,7,8,14,21,22,31,32,33,40,54
39007,185831,68248,311719,579012,428015,172103,56135,108009,198900,18583,25885,22761,60137
```
All 16383 nonempty port sets checked; precisely 14 zero-ready sets, all singletons. No subset hits required F'=373149, nearest absolute error235 (mask7685, F373384, J276132). Also every same-suffix intercept is at most18583, already below either 44681 or44683. Changing ports alone cannot give either shared-clock child. The minimum induced pair floor on the actual ports accounts for only 370: to maintain a useful sharp defect budget, carry the other two registers too. These are finite exact statements about the actual B, not an exclusion of growing suffixes.

## Replay

For each labelled tournament through order6, f[S,u] and g[S,v] count paths of S ending and beginning respectively, with singleton values1 and the usual subset recurrence. J(u,v)=Σ_{nonempty proper S} f[S,u]g[V−S,v]. All 502170 unordered pair controls through order6 had Jsum≥2 (none zero); on the 10650 cases through order5, the full identity above passed, 2002 attained equality, all Jsum even.

The exact replay for R/B_gap uses the same DP on C: for every nonempty proper S⊂C and x∈S,y∈C−S, weight f[S,x]g[C−S,y], accumulating the indicated comparison term according to the actual arc x↔y. This includes backward splits that cannot be counted by deleting a block from an ordinary Hamilton path. For the fourteen-name candidate, DP counts are currently far below the exact-integer range of IEEE double; one may run arbitrary precision instead.

## Structural dictionary / three older roots

* S176's two-hole factorial tariff: independent named ports require actual disjoint slots, not two separate marginals. Here the two-port joint count reduces to positive (base, rise, gap) registers, giving a budget analogous to the exterior tariff.
* S178's SCC-seam observer: the two staggered wires have net flow2, while internal returns and a backward split are hidden by that coarse boundary balance. This is the same design principle as the quotient counter, here with a positive exact tariff rather than an SCC criterion.
* S180's low-count strong-extension threshold: compare intercepts before enumerating legal histories. Kaczynski's S240 strict induced strong-extension result supplies an additional order cutoff, but it applies to actual induced strong subobjects, not arbitrary port relabelings. See [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/5f23972ec25e27774451889fcb085b5b3061f849).
* The two-staircase Gilbreath/Young boundary analogy is exact at the level of the staggered binary down-minus-up accounting, not a claim about primes. Cauchy's Lucas elimination likewise separates projected records from the extra multiplicity; here a backward gap is a necessary marked coordinate. For arithmetic gluing the lesson is the same: retain the obstruction split rather than silently replace it with the net boundary value.

Next: use the pair floor to search port-preserving suffix births and distinguish forward-return and backward-gap reductions. Chan–Pak remains open; no global absolute shtuka follows.
