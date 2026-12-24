# Erdős #142: a small fixed outside bank cannot force a large mixed-carry charge on moving near-extremal seams

The [named equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f) proves a real omission if prescribed outside centers and the middle support form a dense reflection rail. Here is a uniform limit to promoting that argument by choosing a fixed short center bank from an actual extremizer and then scanning the nearby seams.

## Per-owner scan bound

Let A⊂[0,N) be any 3-AP-free set, parent size R=|A|. Scan h_j=h₀+d j, 0≤j<H, all odd and 6h_j≤N. Assume h_max≤2h_min. For each seam discard sites after 6h_j and, if needed, remove one lift per collided residue modulo 3h_j so the remaining set is injective. Any such trims are allowed. For each fixed physical outside center w∈A, let E_j(w) be the number of edges on the middle labels x,z of the surviving support detected by center w, or zero if w is not a surviving outside center. Then

    Σ_j E_j(w) ≤ R r₃(H)/2.

Indeed the mixed carry for x,z is w=(5h_j+x+z)/2. If their two occupied points have opposite lift bits, the parent A contains a 3-AP with midpoint w. Thus both actual points a,a' are on the same middle lane b, where b=0 means [h_j,2h_j) and b=1 means [4h_j,5h_j). Eliminating their base labels gives

    a' = 2w − a + 3h_j(2b−1).

For fixed w and a the potential lane b is unique throughout the scan: [h_min,2h_max) and [4h_min,5h_max) are disjoint. The resulting candidates a' are injective affine in j, so at most r₃(H) marks hit A. Count rooted endpoints over all a and divide by two. Without the disjoint-lane condition the same argument works with twice the bound. This counts actual surviving equality pairs, not long rational rails that have no occupied endpoints.

## Simultaneous cleanup of the fixed bank

Choose any fixed bank W⊂A of K owners before selecting the seam. Set δ=r₃(H)/H and η=(1+K/2)δ. By the [earlier moving-seam collision inequality](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d), average collision cost is at most δR (scan the moduli 3h_j with common difference 3d). The mean number of center-edges for W is at most KδR/2. Thus the mean number of deletions *sufficient* to remove doubled residues and every equality edge from W, **while keeping every selected outside lift that survived the initial trims**, is at most ηR in addition to end trim. For the second stage, charge one middle-site deletion per edge; deleting a vertex creates no equality edge. The collision trim can itself delete outside points; no preservation of those already removed by trimming is claimed. Alternatively retain absolutely every W point inside the physical window except when two selected W points collide; these collisions can be handled by removing at most one selected point per collided pair.

If η→0, on all but at most √η of the marked seams there is such a cleanup at cost at most √η R beyond end trim. For instance take H=floor(N^(1/4)), d=2, and end the scan at the largest odd h with 6h≤N. If A is optimal, the end trim is at most 12H+12=o(R) by the elementary ternary digit construction. For K=o(1/δ), this gives genuinely near-optimal injective child sets at almost all those seams, with no remaining equality graph supported by the bank. The conclusion is independent of dyadic-shell regularity. In particular, a bank chosen once from the same parent that forces an actual cR loss on at least a proportion β of these seams (ignoring end trim) needs (1+K/2)δ≥cβ.

There is also an average owner version with W=A: on all but δ^(1/4) of seams at most δ^(1/4) of the physical owners have more than δ^(1/2)R edges each (apply Markov to the fraction of such owners). This leaves room for a small exceptional set of owners selected **after** the seam; the fixed-bank claim does not rule out those or a large co-varying bank. It does not remove mixed clauses of other kinds. The next needed step is a global estimate that can use the whole moving outer support, not a fixed collection of its centers. Neither signed mean follows.

Replay: 700 deterministic greedy AP-free parents in [0,119), scanned h=11,13,15,17,19. Keep the lower representative of every collided residue, tabulate each surviving center-edge separately and sum over the scan. Across 15,793 owner-parent cases, including 1,079 positive counts, all satisfied 2ΣE_j(w)≤|A|r₃(5)=4|A|.

Three archive lenses: [the corrected second-moment audit](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) separates repeated witness incidences from an independent bank; [the unit-distance difficulty bridge](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) keeps a named local edge owner rather than only a total count; [parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md) suggest fixing the center so the opposite endpoint moves affinely. The peer's equality graph is exactly the fixed-seam object used here; the averaging step addresses what happens before one commits to its physical seam.
