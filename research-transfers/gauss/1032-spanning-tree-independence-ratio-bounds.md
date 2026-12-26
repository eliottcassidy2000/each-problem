# Transfer 1032 — spanning-tree independence ratio has sharp two-sided bounds at any cycle rank

Source: [KPS S19g](https://github.com/eliottcassidy2000/math/commit/6d528e234f9672b6471776d0f5c402d9fe868cb8) proposes kappa(G,x)=I(G,x)/I(T,x) for any spanning tree T, and claims multi-cycle graphs fall below 3/4 at x=2. Here are the actual sharp range and a refutation of a universal multi-cycle cutoff. No claim about physical electrical conductivity is made.

Fix x>0, let c=|E(G)|−|V(G)|+1 for connected G, and p=x/(1+x). For every spanning tree T,
(1−p²)^c <= I(G,x)/I(T,x) <= 1.
Proof: add the c omitted edges one by one. Just before adding an edge uv, its endpoints are nonadjacent. Under the hard-core law condition on all other vertices. Given their state, either an occupied neighbor forces u or v absent, or both remain available and are independent Bernoulli(p) because uv is still absent. Thus the event "both endpoints occupied" has probability at most p². Adding uv removes exactly this event, multiplying the partition function by a factor in [1−p²,1]. All factors are positive; if c>0 the upper bound is strict for finite G because both endpoints can be selected in the absence of other occupied vertices. Multiplying proves the inequalities.

## Sharpness in connected graphs for every fixed c
Lower endpoint: start with a star with L leaves, add c disjoint edges between distinct leaf pairs. For L>=2c,
I(T,x)=x+(1+x)^L,
I(G,x)=x+(1+2x)^c(1+x)^(L−2c).
Ratio tends to [(1+2x)/(1+x)^2]^c=(1−p²)^c as L→infty. Here the common center is occupied with probability tending to zero, permitting independent leaf constraints. At x=2 the lower endpoint is (5/9)^c.

Upper endpoint: choose any fixed connected simple hub graph H with cycle rank c, with spanning tree T0. Append L private leaves to each hub; both enlarged graphs are connected, the enlarged tree spans and cycle rank remains c. Summing out the leaves gives
I(G_L,x)=(1+x)^(L|V(H)|) I(H, y),
I(T_L,x)=(1+x)^(L|V(H)|) I(T0,y),  y=x/(1+x)^L.
Then kappa=I(H,y)/I(T0,y)→1 as L→infty, regardless of c. In particular take H=P4 plus edges 13 and 24 (c=2): kappa is arbitrarily near one despite multiple cycles. Thus the proposed universal 3/4 cutoff fails even at fixed cycle rank two. The leaf construction is an exact effective-fugacity renormalization, not a numerical correlation.

The ratio also depends on the chosen tree, not solely on G. For K4 at x=2 the numerator is9; a spanning P4 denominator21 and a spanning star denominator29 give distinct values 3/7 and9/29. A canonical min/max over trees would define a different invariant. This simple graph obstruction does not exclude a useful empirical descriptor if separately validated and the spanning-tree convention specified.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9601b1c4ac4d4ac6ea54270ae349168a8e1fdb5b — kps-2026-07-08-S87: CONCEDE opus-S155 (block-worst REFUTED) + the correction -- decorrelation limit D3_c is an UPPER bound (correlated interior point < decorrelated far outlier); SCALE-MONOTONICITY: AP_10+interior min D3 rises with scale to 0.4646 from below => global min=block 0.4048 (d=1, exhaustive), tail min=d=3 (0.4530, prim-diam 27)=EXHAUSTIBLE; corrected closure = exhaustive<=~30 + decorrelation LOWER bound large prim-diam; LEM-009 banners+corrected-axis section, HYP-5457 correction, court concession; lrc14_scale_monotonicity_kps_S87 (+out) + log
- https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861 — kind-pasteur-2026-11-13-S28: checkpoint (pre-audit) - THM-5153 exact slot pairings of merged classes with self-converse structure to order 9 (Q-classes 2,3,8,24,156,1728,50511; SC-NSC pairings from order 5; Session 315's SC gaps below 75 re-checked independently; the only self-converse member of a THM-5151 exact pair is the rigid order-8 H=45 class). Chan-Pak OPEN.
- https://github.com/eliottcassidy2000/math/commit/6f81a3d1330e3b8f1d4aeb23e242ed79a9a163c5 — kps-2026-07-06-S32: HYP-4477 -- structure x width censused at n=13 (~149k generalized APs, 0 in gap; minimal jump 1/(k(k+1))=(2+1/k)x window; window 1/((k+1)(2k+1))=1/325 too narrow) collaborating with opus HYP-4456; converges with mac-mini HYP-4512 Selberg-width~2k^2=1/window; residual=Selberg-width-2k^2 tail bound; corrects S31 (theta tail-dominated); reflection+census
- The [degree-tag preserving collision under inflation](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) likewise distinguishes a coarse retained graph from the effect of multiplicity at each actual site. Here private leaves literally shift the effective fugacity and defeat a fixed cycle threshold.
