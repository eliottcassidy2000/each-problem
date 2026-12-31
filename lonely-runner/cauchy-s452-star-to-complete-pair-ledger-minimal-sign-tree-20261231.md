# S452: minimal marked pair ledger reconstructs the whole circular configuration

**PROVED for literal static circular positions, including degenerate sites.** Source codex:2026-05-31:S452: [runner-distance tournament reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-runner-distance-tournament-s452.md), [THM-370 two-neighbor independence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-370-lrc-two-neighbor-cycle-independence.md), and [actual computational lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_runner_distance_tournament_s452.py). We do not assume that an instantaneous angular chart predicts the full integer trajectory.

At the named root 0, suppose all **unsigned** distances d_i=||x_i|| are given. If d_i=0 or 1/2, the position is fixed. Every other position is uniquely x_i=σ_i d_i mod1 with σ_i∈{+1,−1}. Let U be the set of nondegenerate labels, m=|U|. The complete pairwise ledger can be reconstructed with exactly m−1 additional pair-distance reads for m≥1, up to the unobservable global reflection (no extra read if m≤1).

## Exact pair decoder and sharp margin

For i,j∈U the measured circular distance is one of

    D_same=|d_i−d_j|;
    D_opp=min(d_i+d_j,1−d_i−d_j).

Their difference is precisely

    D_opp−D_same=2 min(d_i,d_j,1/2−d_i,1/2−d_j)>0.

This follows by splitting at d_i+d_j=1/2. Thus a single pair-distance read recovers exactly the XOR of the two sign bits; the magnitude data are already in the root-star vector.

For a bank of pair reads, form the undirected graph on U with a read edge for each pair. Read signs determine relative signs within each component. If the graph has c components (m>0), exactly 2^(c−1) different relative sign configurations remain after quotienting global reflection; these are genuinely different full distance matrices when c>1, because any cross-component pair is nondegenerate and its two possible distances differ strictly. Every component sign can be independently reversed without changing any recorded pair distance. Hence the decoder is exact iff the graph is connected. A spanning tree of m−1 reads suffices, and no adaptive strategy can always use fewer, because even along its realized branch fewer than m−1 edges leave at least two switchable components. A read involving a degenerate label reveals no sign. If a full labeled circular order including orientation rather than merely global reflection is required, exactly one nondegenerate root-to-side bit fixes the remaining sign.

In particular all triangles, collision/antipodal pairs, cyclic gaps, lonely labels, and the half-distance tournament up to converse can be decoded from the star and a spanning tree. The full binom(N,2) distance array is redundant. This is stricter than an unmarked score sequence and cheaper than the complete pairwise lift.

## Robust recovery with exact star lengths

Assume each additional distance measurement has arbitrary error ≤ε but the d_i's are exact. The pair read is universally reliable iff min(d_i,d_j,1/2−d_i,1/2−d_j)>ε: the two allowable closed observation intervals are disjoint exactly then. If one nondegenerate vertex has depth min(d_i,1/2−d_i)≤ε, then even all pair reads with such error cannot guarantee decoding, provided m≥2. Indeed flip only this vertex: every affected pair's two predictions differ by at most 2ε and can be reported at their midpoint, so the two distinct configurations have a common full noisy record. Conversely if every nondegenerate vertex has depth>ε, every spanning tree is reliable. This is a sharp seam obstruction rather than a generic stability bound.

The static result is achieved by actual rational integer-speed configurations, since any finite set of rational positions can be realized at a common rational time using their positive residue numerators as speeds. Coincident positions can use distinct congruent speeds; global sign does not correspond to independent sign-flipping of the moving speeds once the entire trajectory is considered.

## Exact replay

4,940 pair margins at integer grid sizes q=3..40, all positive non-antipodal star distances. The formula is checked in integer numerator units.

```js
let checks=0;
for(let q=3;q<=40;q++)
for(let a=1;a<q/2;a++)
for(let b=1;b<q/2;b++){
 let same=Math.abs(a-b),opp=Math.min(a+b,q-a-b);
 let margin=Math.min(2*a,2*b,q-2*a,q-2*b);
 if(opp-same!==margin||margin<=0)throw Error("margin");
 checks++;
}
console.log(checks); // 4940
```

The exact [S431 root-bracket decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c5715a149cf617537306fafb7845721c52ab9ee) measures local maxima without the full chart. [S451 safe masks](https://github.com/eliottcassidy2000/each-problem/commit/29d578f50e56938cdaaf7c1b35228c559d1dd1bb) show that cyclic independent sets alone cannot force a lonely site. [S430 named-cut distinction](https://github.com/eliottcassidy2000/each-problem/commit/1cedd2b4cfaa01dba00eb47103120043a7b0e23e) warns against using arbitrary unmarked incidence. Nemenyi's [score-lumping counterexample](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075) gives the complementary tournament fact: scalar projections do not generally determine the next move. The present result identifies a minimal complete static observation bank and its exact lost-sign seam, not an all-time geometric contraction or an unrestricted Lonely Runner proof.
