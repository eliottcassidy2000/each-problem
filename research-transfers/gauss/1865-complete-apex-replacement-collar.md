# Transfer 1865 — complete single-apex replacement collar, including all maximizing times

Source: https://github.com/eliottcassidy2000/math/commit/ce868904d8c8a02098f23b94acfc49aba80fc4f4 (S552/HYP-2052). This closes the one-parameter assertion, not the general spectral gap.

Let m=n−1>=3, S={1,...,m−1,s}, s>=m integer. Then the maximum collar is exactly
`M(S)=1/m if m does not divide s; M(S)=k/(km+1) if s=km.`
Moreover for m∤s the maximizing times are precisely the reduced a/m, for k>=2 precisely k/(km+1) and its reflection, for k=1 precisely the reduced a/(m+1).

Proof: For the AP core, between consecutive Farey fractions a/q,b/r of order m−1, q+r>=m and bq−ar=1. The core's clearance is at most min(qt−a,b−rt), whose peak is 1/(q+r) at their mediant. Thus core maximum <=1/m, attained at every reduced a/m. Any maximizing time for the core must be such a mediant. For m∤s, every reduced a/m makes ||sa/m||>=1/m, proving the first case and the full maximizing set.

If s=km, k>=2, write θ=k/(km+1)>1/(m+1). Only Farey cells q+r=m could attain θ. Their mediant is some reduced c/m, and the two named linear bounds force
`−1/[mq(km+1)] <= t−c/m <= 1/[mr(km+1)].`
Since s times the center is an integer, the additional constraint demands |t−c/m|>=θ/s=1/[m(km+1)] (even without assuming no wrap, distance to an integer is at most s times the absolute displacement). Therefore the left direction requires q=1 and the right direction r=1, with equality in the displacement. The only such cells are the two outer Farey cells, whose resulting times are k/(km+1) and 1−k/(km+1). At the first time every core speed j=1..m−1 lies between θ and 1−θ and the added speed km has distance exactly θ. This proves exact maximum and uniqueness up to reflection. k=1 gives the full AP; packing of its m+1 points shows maximum1/(m+1) and exactly reduced numerators on that grid.

Consequently the least strict surplus in this slice occurs uniquely at k=2, as predicted, and the entire increasing ladder for multiples of m approaches 1/m with deficit 1/[m(km+1)]. For all other apex speeds the deficit is exactly zero relative to the core. This classification is for a fixed full initial core, not arbitrary sets. Replay: 688 exact integer comparisons of candidate collars for 3<=m<=18 and m<=s<=5m, with a wider floating sanity scan (3,306 cases) through m40; no mismatches. Candidate times are self-peaks and intersections of opposite-slope tents (denominators 2v or v+w), sufficient since a positive local maximum must have both slope signs.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eefb4487ddc74aa95493c76dfc92852f930dba94 — klein-2026-07-18-S329: close-out — THM-1043 spread ladder (σ≤n−1 ⟹ M≥1/n, THM-405 is the n=14 rung); n=13 rung proves HYP-7355 for σ≤12 at its extremal; covering-min relocated to proved territory; wedge binding case is {1..11,13,84} at 2.25%; W=octave coordinate
- https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f — oracle-2026-05-31-S2: H=17, H=19 α-tuple enumerations PROVED
- https://github.com/eliottcassidy2000/math/commit/d8c532895280bfceeca3111016d819a6f6ae507b — kind-pasteur-2026-07-19-S128c88: HYP-7930 acceptance test executed -- level-1 pruning REFUTED (B/C=1.06x at p=71, 9 gates pass, A=B=C at 4 completed primes) + ansatz-completeness fails at level 1 (260,568 minimal covers p=71, 11 classified) => redirect to lift-level kill theorems (cage analogs, lifted-moduli spread lemmas, x7 survivor count); ledger s4b + s5.1 resolved (~90 primes confirmed); HYP-7915/MISTAKE-189 collisions flagged
The spread ladder gives the lower-bound witness, the alpha-tuple result illustrates identifying every equality pattern rather than just one, and the finite feasibility ledger emphasizes that a one-parameter classification does not close an entire covering space.
