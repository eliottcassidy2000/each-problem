# Transfer 2094 — Disjoint triangle packing on the all-zero staircase

Source: https://github.com/eliottcassidy2000/math/commit/5cc72bfa85353413f59e3559dd87685c331100ac (monad-formalizer S1, THM-410). The archive proves that in a transitive order with disjoint reversed edges, every directed triangle is a reversed pair plus one interior site. We extend the result to vertex-disjoint triangle packing.

## Theorem
In the staircase d0<...<d(k-1)<r0<...<r(k-1) with reversals (di,ri), the maximum size of a disjoint directed-triangle packing is floor(2k/3). The number P2 of unordered pairs of disjoint directed triangles is exactly
P2 = binom(k(k−1),2) − 2[binom(2k−1,3)−binom(k−1,3)] + k(k−1)^2/2.
This is an unmarked, actual triangle-packing invariant, not the total odd-cycle packing polynomial or H.

Proof: a selected pair i can take d_j as its third vertex iff j>i, or r_j iff j<i. Select s=floor(2k/3) pairs with u=k−s others in a consecutive central band. Choose a of the selected pairs left of that band and s−a to the right, with both a,s−a<=u (since s<=2u). Assign distinct central d endpoints to the left pairs and distinct central r endpoints to the right pairs. All resulting triples are disjoint. Counting vertices proves optimality.

For the pair count, each d_i lies in k−1 own triangles plus i other triangles; r_i lies in k−1 own plus k−1−i others. Thus sum over vertices of binom(local triangle degree,2) equals 2[binom(2k−1,3)−binom(k−1,3)]. This counts pairs sharing two sites twice. Pairs on one reversed edge contribute k binom(k−1,2) to the two-site overlap; for distinct reversed pairs i<j the only way to share two sites is third vertices d_j and r_i, giving binom(k,2) more. Subtract the resulting number of intersecting pairs from binom(k(k−1),2).

More generally the complete packing polynomial on ANY reversed matching M is
sum over J subset M of x^|J| times the number of injections f:J→V\endpoints(J), with f(a,b) strictly in (a,b). This follows from the unique reversed-edge tag of each triangle. Each term is the rectangular permanent of an interval-eligibility matrix (the empty injection contributes one). It gives a finite exact algorithm and separates choosing the edges from their competing interiors.

Replay: for k=2..14 enumerate each triple via its named reversed pair and interior slot; test all unordered pairs by bit-mask disjointness. Observed table [k,P2,max]:
```json
[[2,0,1],[3,1,2],[4,16,2],[5,70,3],[6,200,4],[7,455,4],[8,896,5],[9,1596,6],[10,2640,6],[11,4125,7],[12,6160,8],[13,8866,8],[14,12376,9]]
```
The maximum column is the proven formula. The pair-count checks are exact.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517 — kind-pasteur-2026-07-18-S128c55: THM-1011 (VII) last stratum measured safe + witnessed at modulus 7k+1; residual = one counting lemma + session log
- https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80 — opus-2026-03-09-S50: derived sequences + A246107 diagonal + A049312
- https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430 — codex-2026-06-19-S24: checkpoint - add block-frequency transfer scout
The residual stratum reduction suggests selecting the reversed edges first; the row-column enumeration retains injection constraints; the reciprocal-lift scout distinguishes low-order coincidences from the actual signed lift. Hadamard's interval companion uses interval overlap among marked cycles; here the third-site allocation is an additional physical matching constraint, explaining why one cannot simply carry his marked renewal polynomial over to all actual cycles.
