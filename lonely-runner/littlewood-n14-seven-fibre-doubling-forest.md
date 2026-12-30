# Pair-overlap forests give simple unbounded fourteen-runner fibre families

2026-12-30. Generalizes the scaled-template condition in [the seven-divisible fibre theorem](https://github.com/eliottcassidy2000/each-problem/commit/04f3a5ae785098b7b7ada367f757ce2a3cde0d6e), using the [sharp reciprocal-threshold pair overlap](https://github.com/eliottcassidy2000/each-problem/commit/326f61c1947cda235dd58e56ae4177e095609911). No speed height cap is imposed.

Take thirteen distinct positive integer speeds, exactly r of which are divisible by 7, with 8≤r≤12. Let W={v/7:7 divides v}, the r distinct core speeds. A **doubling edge** is an unordered pair {w,2w} contained in W.

**Theorem.** If W contains at least 2(r−7) distinct doubling edges, then the full safe-time measure at threshold 1/14 is at least
```
(r−6)(13−r)/637.
```
The two doubling pairs needed when r=8 may be disjoint or share a vertex; no common three-term geometric progression is required. This is a strict extension of the earlier scaled {1,2,4} guard for that case. More generally, for r=8, a single doubling edge plus any other distinct pair whose reduced larger speed is at most 8 already guarantees full-safe measure at least 1/2548.

## Exact forest union inequality

Write D_w for the event ||wτ||<1/14, of measure 1/7. For an unordered pair define I(u,v)=measure(D_u∩D_v). The sharp reciprocal-threshold result gives I≥1/91 for every distinct pair. The exact center-interval formula gives I(w,2w)=1/14. It also gives I(u,v)≥1/(7B) when B is the larger reduced speed, simply from the common-root interval contribution.

For any spanning tree T on W,
```
measure(∪_{w∈W}D_w) ≤ r/7 − Σ_{uv∈T} I(u,v).
```
Root the tree anywhere, introduce its vertices in parent-before-child order, and subtract the child-parent intersection when adding each new event. Each subtracted intersection lies in the previous union, so this is an exact upper bound regardless of how different pair-overlap regions intersect. Optimizing the right side is a finite maximum spanning tree problem on known pair weights.

The doubling-edge graph is a forest: every connected component lies on the sequence with a fixed odd part and successive binary powers; gaps cause separate paths but cannot create a cycle. Thus all e doubling edges can be extended to a spanning tree, and the remaining r−1−e edges have weight at least 1/91. The core-safe measure is therefore at least
```
1−r/7+e/14+(r−1−e)/91
   ≥ (13−r)/91        when e≥2(r−7).
```
The translated prime fibre t=(a+τ)/7, a=0,...,6, preserves all core phases for fixed τ. Each of the 13−r remaining speeds forbids at most one a, since the strict danger interval has length equal to the complete seven-grid spacing. At least r−6 choices survive at every core-safe τ. Integration proves the stated full-safe measure bound.

At r=8, suppose instead that there is just one doubling edge and a second distinct pair of reduced maximum B≤8. Any two distinct simple edges form a forest, even if incident, so extend them to a tree. Its overlap sum is at least
```
1/14 + 1/56 + 5/91 = 1/7 + 1/728.
```
Thus core-safe measure≥1/728; the fibre factor 2/7 gives full-safe measure≥1/2548.

## Scope

This is an explicit structural sufficient condition, not a characterization of sufficient overlap, and not unrestricted Lonely Runner. The general maximum spanning tree bound can use all exact observed pair weights instead of the coarse doubling guard. The [quantitative Bohr margin transfer](https://github.com/eliottcassidy2000/each-problem/commit/9a5c40aad80f2dad8c09d2ed2e2479b68d98ab3f) gives a much weaker but universal positive bound in the exactly-eight-divisible case via the classical Chen–Cusick theorem. The present proof is elementary and its constants are much larger for the stated structural families.