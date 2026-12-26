# Literal blocker boards can be planted inside actual near-extremizers

The [sharp odd-gap cover spectrum](https://github.com/eliottcassidy2000/each-problem/commit/107c5e7fda71a8d1bae8706d17b6d71dda8a2619) was established for unconstrained AP-free parents. A small planting cost shows why cardinal near-extremality alone cannot exclude such local charts. In particular, at every sufficiently large N, a subset of [0,N) of size (1−o(1))r_3(N) has a literal exterior pair of any prescribed fixed odd gap whose minimum joint repair is unbounded. The nonisolated blocker graph can be exactly the prescribed growing comb; no outside blocker edges need be retained.

## General planting estimate

Let A be any 3-AP-free subset of [0,N) of size R. Fix gap d>0 and an AP-free offset board S of p positive integers, contained in [H+d,N−1], with H≥1. Scan x=N+d,…,N+d+H−1, the proposed insertions x and x+d, and the planted old points P_x=x−S. For every such x, P_x lies inside [0,N). The board's two-exterior blocker graph is translation-invariant in x. Also 2x−(x+d)=x−d≥N, so the two future targets cannot jointly have a third old point in an AP.

There exists a scan value x for which deleting
`O( p + (p+1) R^2/H + p^2 R/H )`
original points suffices to add P_x without an old AP or any blocker edge having an endpoint outside P_x. Proof by literal average:
- Remove any original/planted duplicate (at most p).
- For each pair of original points, the number of third completions of a 3-AP is at most three. For a fixed offset s each completion gives at most one scan value of x with x−s equal to it. The same argument for the two targets uses their two fixed offsets. This gives O((p+1)R²/H) on average for two-original/one-planted or two-original/one-target triples.
- One original point with two planted points gives O(p²R/H) on average: for each fixed offset pair every potential third completion moves with coefficient 1 in x. The same reasoning applies to one original, one planted and one target, or delete at most six original completions per planted point directly for each x.
- There are no APs internal to P_x and no old completion from using both targets. Remove an original point from each remaining mixed triple, then add P_x. Deleting can only destroy triples. All the planted/blocker relationships are preserved exactly, and every other original point is isolated in the two-target blocker graph.

This is a translation-average existence bound, not a statement about one designated seam.

## Growing example at actual extremal size

Take R=r_3(N), density delta=R/N, and k=floor((log_2(1/delta))/4). Use the extremal width-two comb with k odd-depth centers and 3k edges: spine offsets m0*2^h for 0≤h≤2k, plus m0*2^(2i)+d for 1≤i≤k. Here m0=floor(N/(2*4^k)), and take H=floor(m0/2). For large N, m0>2d, H+d≤m0 and max S≤N/2+d≤N−1. This is the exact AP-free board from the cover-spectrum proof, with matching and cover size k. Its p=3k+1 points are planted in a suitable extremizer by the average estimate above. Since 4^k≤delta^(-1/2), the relative loss is
`O(k/R + k sqrt(delta) + k^2/(N sqrt(delta)))=o(1)`.
Here delta→0 by the classical Roth theorem, and R grows faster than log N even by the simple digit construction (e.g. use only digits 0,1 in base 3). The least joint deletion budget for the two exterior candidates is exactly k. More generally, any AP-free blocker board that fits the displayed offset window can be implanted, with the same complexity as its named graph and the stated cost.

This does not claim that an exact extremizer contains a hard chosen pair, or that cheap pairs cannot coexist. It rules out eliminating all such local obstructions from an argument using only relative cardinal near-extremality. It neither proves a signed mean nor the fixed-length equivalent.
