# Half compression forces a linear near-progression matching

Let A⊂[0,N) be 3-AP-free and s=|A|. Make a 3-uniform hypergraph H on the physical points of A. A triple is an edge if its two gaps differ by one, or if they differ by two and the shorter gap is odd. Let τ be the minimum vertex cover and ν the maximum disjoint packing. Put R_sum=r_3(floor(N/2)+1)+r_3(ceil(N/2)), and let J count adjacent pairs in A. Then

    τ ≥ max(0, s−floor(2 R_sum/3), ceil(s−(R_sum+J)/2)),
    ν ≥ ceil(τ/3).

On the [good dyadic shells](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), for actual near-extremizers with relative size deficit o(1), this gives τ≥(1/3−o(1))s and ν≥(1/9−o(1))s. This is a matching of marked physical near-progressions, not the prescribed-lane literal AP matching from a seam.

## Proof

The maps f_0(x)=ceil(x/2) and f_1(x)=floor(x/2) send [0,N) to intervals of lengths floor(N/2)+1 and ceil(N/2), respectively.

Each triple in H makes a nondegenerate progression in exactly one of the two maps, and no other non-progression triple does. This is the earlier [periodic compression calculation](https://github.com/eliottcassidy2000/each-problem/commit/db1dd9fc4c27267ca28b74e6ffdf65fc4a5e7551), valid also at q=2,3: the rounding error in the second difference is bounded by 2(q−1)/q, so the original gap difference is at most two whenever the compressed one vanishes. The same two residue tests determine the surviving phases. Reflection interchanges the phase conventions but not the condition.

Delete any vertex cover and let B be the remaining b points. Both f_0(B),f_1(B) are then AP-free; if an image AP existed, sorting any three chosen preimages gives an edge still in B. The adjacent pairs of B are disjoint (no consecutive triple), and each pair is identified in exactly one phase. Hence the two image sizes sum to 2b−J_B≥3b/2 and also ≥2b−J. Bounding both by their interval maxima gives the claim, and the union of any maximal edge-disjoint packing is a vertex cover. The good-shell r_3 ratios give R_sum=(1+o(1))s for the literal lengths.

## What the bound does and does not separate

A one-apex reflection family of the form QB∪{1}, with symmetric AP-free B and even Q≥4, can pack many marked defect-two witnesses through the same apex in every modulus q dividing Q. It cannot explain this cover lower bound on genuine good-shell near-extremizers. More generally, if all the qualifying defect-two triples can be hit by K points, the defect-one subhypergraph alone has cover number at least (1/3−o(1))s−K, hence has packing number at least one third of that. Otherwise the resonances themselves need a growing cover. The conclusion does not decide between these alternatives, control either signed power mean, or prove the asymptotic.

Exact replay: 43,336 triples for q=2,3,4,5 checked all phases against the literal residue rule. Link to prior [isolated insertion blockers](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012): bounded owner multiplicity is not needed here, because deleting a transversal forces two genuinely AP-free compressed images.

Three archive lenses: [opposite active constraints fixing a denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20469-L20476); [different bounded-arity completeness registers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54862-L54869); [physical position-set checks before a polynomial read](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68167-L68175).
