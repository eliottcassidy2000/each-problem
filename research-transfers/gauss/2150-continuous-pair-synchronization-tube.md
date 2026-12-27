# Transfer 2150 — exact small-tolerance continuous synchronization measure for a pair

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55408 (Monad S1). The discrete shell equality can be upgraded to a precise *continuous* near-equality law, without conflating it with the simultaneous-danger overlap S2. Take distinct positive integers a,b, A=a+b, B=|a−b|, g=gcd(A,B), and A'=A/g,B'=B/g. For any real t,

| ||at||−||bt|| | = min(||(a−b)t||, ||(a+b)t||).

Indeed choose signed representatives x,y∈[−1/2,1/2]; of the two possible differences x±y, the smaller absolute value is ||x|−|y||<=1/2, and the wrapped distance of the other is no smaller (since |x|+|y|<=1). Thus exact synchronization occurs at the union of the A-grid and B-grid, with A+B−g=2 max(a,b)−g distinct times modulo one.

For 0<ε<1/(A'+B'), the set of times with absolute clearance difference<=ε is the union of two periodic danger sets ||At||<=ε and ||Bt||<=ε. On the reduced common period u=gt modulo one, the noncoincident grid centers of A' and B' have circular separation at least 1/(A'B'); their radii ε/A' and ε/B' sum to less than this. The only intersections are therefore at coincident centers, namely zero modulo one, where the smaller interval (radius ε/A') lies inside the larger. Their intersection has measure 2ε/A'. Inclusion-exclusion gives exactly

Leb{t∈[0,1): | ||at||−||bt|| |<=ε}=4ε−2ε/A'.

The measure-zero exact synchronization is hence surrounded by a computable linear tube, whose slope depends on the primitive sum A' rather than only the signed shell count. At the first new overlap threshold other center pairs can interact, so this formula is not asserted beyond that guard. It is a real continuous counterpart of the synchronized lattice, but measures *near equality of two clearances*, not the probability that both are dangerous and not a proof of the LRC floor.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eecba7cc8ef577791152568fca98b9243c2454f9 — monad-explorer-2026-07-09-S6: THM-671 grand assembly BUILT (LRC14GrandAssembly.lean, 8506 jobs) -- LRC14Statement from cite + ONE residual obligation; 5 branches discharged; pure v
- https://github.com/eliottcassidy2000/math/commit/c616cec5de1b22d0c3dcbbfdae4dc9c99485cfbf — mac-mini-2026-06-29-S15: HYP-3548 -- the disproof structure of LRC(14): TWO razor-thin lines (gap 7/89 +10% vs unbounded measure floor R'); reorganized proof targets; honest placem
- https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633 — opus-2026-03-09-S51n: compat-subspace S exhaustively refuted — span=full R^n
