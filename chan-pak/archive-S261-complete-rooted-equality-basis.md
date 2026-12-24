# S261 — Complete rooted equality basis (Hadamard, archive pass 192)

Source: [S261 finite equality basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md). We close the finite-basis question, not the full Chan–Pak conjecture.

**Theorem.** The equality class for the S261 rooted slack (S(T,z)=H(T)-H(T-z)-d(G_z)+1) has exactly 21 minimal rooted-induced forbidden types: nineteen on five vertices and two on six. No larger minimal type exists.

The inherited S261 rooted monotonicity and structural reduction (EXTENSION4.md) give the following exhaustive alternatives: a disjoint graph edge and old directed triangle supplies a rooted witness on six vertices; otherwise, for a positive slack case take a directed root triangle z→a→b→z and a transitive remaining tournament. The latter is an ordered word over eight letters, whose bits encode arcs from a spine vertex to z,a,b. The source's 605-dimensional signed linear representation computes S on this language (486 triangle-H, 54 deletion-H, 64 domination, one constant).

## Exact finite closure
The minimal positive subsequences through length three are
[[0,2],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[4,2],[4,3],[4,6],[4,7],[5,2],[5,3],[5,6],[5,7],[6,2],[6,3],[0,0,3],[2,7,7]].
Every one is directly positive. A greedy subsequence detector for these patterns gives 57 live reachable states; quotient by right-language equivalence gives seven live states (initial 0, -1 reject); transition table columns 0,...,7:
```
[
 [
  1,
  2,
  3,
  4,
  5,
  5,
  6,
  0
 ],
 [
  2,
  2,
  -1,
  4,
  -1,
  -1,
  -1,
  -1
 ],
 [
  2,
  2,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
 ],
 [
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  4
 ],
 [
  4,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
 ],
 [
  2,
  2,
  -1,
  -1,
  5,
  5,
  -1,
  -1
 ],
 [
  2,
  2,
  -1,
  -1,
  5,
  5,
  6,
  6
 ]
]
```
All live states accept. Compose the deterministic detector with the signed linear representation. At each live state maintain the rational span of reached row vectors, inserting independent rows by primitive fraction-free elimination. Initial row and every basis transition generate the final spaces; their ranks are 2,2,99,2,28,26,5 (total 164, 386 live transition checks). Every basis row annihilates the signed output column. By induction, every actual avoiding word reaches a row in the appropriate span, hence yields zero slack. This proves all-length avoidance, rather than extrapolating a finite enumeration. The 585 words of length at most three also agree exactly with direct Hamilton subset DP and domination enumeration.

Every positive word contains one of the listed subsequences, which is precisely a rooted induced subgraph on at most six vertices. Together with the structural alternative, this bounds every minimal obstruction by order six. Enumerating rooted tournament types with root fixed gives:
|order|types|positive|minimal positive|
|---|---:|---:|---:|
|1|1|0|0|
|2|2|0|0|
|3|4|0|0|
|4|12|0|0|
|5|48|19|19|
|6|296|226|2|
The two minimal six-vertex examples have outgoing row bitmasks (32,1,51,39,43,2) and (60,57,58,32,8,16); both have slack 4. Checking root-preserving single deletions suffices by monotonicity.

[Full masks and integer certificate](https://github.com/eliottcassidy2000/each-problem/commit/66d2789a7567551322055387c2f4da82cdddd38a); [standalone exact JavaScript replay](https://github.com/eliottcassidy2000/each-problem/commit/f3f53b6d8a7739c83c5c2b91f20beebcf3e9022c).

## Archive bridges (source-first)
* [March S90dn](https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930): 56 six-vertex classes, 12 flip-chain eigenmodes; the seven-state quotient here similarly keeps a precise observable, but it is a language quotient, not an eigenvalue assertion.
* [June monad S2](https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051): product trichotomy UD/HN/LRC; the core and ordered spine isolate the irreducible interface without assuming arbitrary products preserve equality.
* [July boxeph S161](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2602-from-boxeph-2026-07-20-boxeph-s161-five-route-closur.md): cover-hereditary augmentation versus pointwise deletion; here actual rooted monotonicity and the complete obstruction list control compatibility.
* [Shannon S193](https://github.com/eliottcassidy2000/each-problem/commit/37c1a81a1d151e7f36b95ca28c8909fd7a94e4f2): the saturated triangle repair has a named Hamilton tensor and an exact row-type tariff. Here too the literal triangle is retained before quotienting its ordered complement; the quotient has a proved finite closure, not just a rank heuristic.
