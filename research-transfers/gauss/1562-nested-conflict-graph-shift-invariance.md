# Transfer 1562 — strict nesting preserves the whole conflict graph

Source: https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927 (Oracle May 10 S1).
The conjectured interior shift invariance is substantially stronger than equality of H: the entire odd-cycle conflict graph (with cycle length labels) is invariant.

Fix outer reversed arc (a,b) of length R and inner (c,d) of length r with a<c<d<b, r>=2. The four endpoints remain distinct. The middle interior has r-1 sites, and the outer-only exterior sites (strictly between outer endpoints and outside the closed inner interval) number m=R-r-2. A cycle has either the outer return only, inner only, or both, as in https://github.com/eliottcassidy2000/each-problem/commit/fea47db3c981f9a12bf41d55c29b373c6dc5f84b.

- Outer-only cycle is a subset of outer interiors of odd size. The only additional exclusion is selecting both inner endpoints and no middle interior: their ascending arc is reversed. This depends only on the three named parts, not on the left/right exterior split.
- Inner-only cycles use odd subsets of the middle interior.
- Both-return cycles have two ascending links a->d and c->b. Middle sites may be unused or assigned to either link; each exterior site, if chosen, belongs to the uniquely eligible link (left belongs to first, right to second). Total selected interior parity is odd.

Between ANY two interior shifts, match the four endpoints by role, middle sites by order, and exterior sites by an arbitrary bijection, even crossing from left to right. In the both-return case retain middle assignments and reassign each chosen exterior site to its uniquely eligible new link. This defines an invertible map of directed odd-cycle occurrences (monotone links determine the cyclic order), preserving their vertex supports under a common site bijection. Hence it preserves all pair intersections and the full conflict graph, as well as every cycle's length. The rearrangement is not a tournament isomorphism and does not assert that actual named Hamilton paths map under the site bijection.

For explicit formulas put T=2^m, U=3^(r-1), L=1[m=0], s=(-1)^(r-1). The single outer count is 2^(R-2)-(T-L)/2, single inner 2^(r-2), both-return (TU-Ls)/2, and disjoint pair count (TU-L-T+Ls)/4. Thus
 H = 1+2^(R-1)+2^(r-1)-2T+2TU.
The same-endpoint boundary value is 1+2^(R-1)+2^(r-1)-2^(R-r-1); the difference is 3^(r-1)2^(R-r-1), as conjectured. The stronger conflict isomorphism proves invariance at every fugacity, not only z=2. The nested conflict graph need not be a cluster graph: at r=3,R=5, m=0, alpha2=(9-1-1+1)/4=2, and a both-return cycle contains all four endpoints so it intersects both members of a disjoint single-return pair. The induced three-vertex path kills the universal cluster-graph assertion from the later reliability report.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980 — opus-2026-11-11-S93: lane folders of the wave (twoapex, digits, seeds, thinorbit: scripts, outputs, the finishers' and verifiers' programs and proofs; binaries and one regenerable class list left out), programs of the proof-readers and interrupted verifiers of THM-5141, session note (lanes section still to be aligned with the verifiers' corrections). All four lane verifiers: no claim refuted. Chan-Pak OPEN.
- https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a — opus-2026-03-21-S125: session close — SRCP conjecture verified
- https://github.com/eliottcassidy2000/math/commit/1f347623665246232eaa321f8e56884e84537281 — kind-pasteur-2026-03-22-S20k: H = 1 + N_120 - C(n,3) for n<=4, exact angle count formulas proved
