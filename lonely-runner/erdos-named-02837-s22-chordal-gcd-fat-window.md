# S22 transfer 555/5399 — the chordal gcd window tariff beyond Hunter's tree

Source [kind-pasteur S22](https://github.com/eliottcassidy2000/math/commit/edef4c976068475e93f09eb6b85184f0ba7d65a1), full [LRCFatBlockChain.lean](https://github.com/eliottcassidy2000/math/blob/edef4c976068475e93f09eb6b85184f0ba7d65a1/04-computation/lean/TournamentH7/TournamentH7/LRCFatBlockChain.lean) read. Its fat-tooth lemma is for <=6 rates with an arithmetic mass-premise; the header proposes Hunter's forest discount for seven and notes the equality at eight for uniform 1/49 pair floors. Logical index 2837/raw 2856. The source formalization receipt is not a new kernel replay. Here we give an exact higher-clique, interval-valued arithmetic witness beyond the named forest.

## 1. Chordal Bonferroni
For a chordal graph G on named bad sets F_i and any point t, let S={i:t in F_i}. Then
`1_{S nonempty} <= sum_{nonempty cliques Q of G} (-1)^(|Q|+1) 1_{all i in Q active}`.
The right side is the Euler characteristic of the clique complex of G[S], or exactly its number of components. For a self-contained proof take a perfect elimination order (or assume one is supplied). Remove each simplicial vertex: the cliques containing it have total signed contribution (1-1)^d, where d is the remaining degree, equal to zero unless isolated. Induced restriction preserves the order, and eliminating a vertex whose remaining neighbors form a nonempty clique does not split a component. The isolated eliminations therefore count components. Forests give Hunter; complete connected components give exact union within each component. Without chordality this statement is false: activating all four vertices of an induced square gives 4−4=0.

## 2. All named clique intersections from gcds
Fix h=1/14 and target output length ell>=0 in a time interval. A proposed center t is forbidden for a speed w if it lies in open teeth around k/w of radius r_w=h/w+ell/2. Impose 2r_w<=1/w for each w (output fits one good arc). For every graph edge a,b impose the arithmetic guard
`h(a+b)/gcd(a,b) + ell*a*b/gcd(a,b) <= 1.`
Their distinct center separation is at least gcd(a,b)/(ab); the guard says the two radii sum is at most that separation. Thus intersecting OPEN teeth of different speeds on an edge must have exactly the same center. Equality of endpoints is not overlap. For any clique Q all its active tooth centers coincide, and the common centers are exactly k/g_Q, g_Q=gcd{w_i:i in Q}; the smallest radius belongs to M_Q=max{w_i:i in Q}.

Hence its intersection is exactly a single tooth comb of period 1/g_Q and density
`rho_Q=g_Q/(7M_Q)+g_Q ell.`
Its mass on any center interval J of length l differs from rho_Q*l by at most rho_Q(1-rho_Q)/g_Q, by the one-period sawtooth primitive. This handles every clique, including singleton Q.

Let D=Σ_Q (-1)^(|Q|+1)rho_Q and E=Σ_Q rho_Q(1-rho_Q)/g_Q for a chordal graph satisfying the guards. If D<1 and
`L > ell + E/(1-D)`,
then every closed input interval of length L contains a common closed output interval of length ell, at threshold 1/14. Proof: allowed center interval length L−ell; integrate the chordal pointwise inequality and use the worst signed discrepancy E. The forbidden-center measure is strictly below L−ell. Pick an un-forbidden center. The actual un-fattened interval of width ell then remains good for all named speeds. This is a true block level, usable anywhere in S22's GLevel nesting chain; no universal pair-independence assumption.

## 3. Eight-rate explicit family beyond its named forest
Choose rates (6,10,15,7,21,11,132,13) and contact graph K3 on (6,10,15), K2 on (7,21), K2 on (11,132), singleton 13. These components retain the 2·3,2·5,3·5 arithmetic triangle. At zero fatness, pair overlap densities in K3 are 1/35,1/35,1/21, with triple 1/105. The triangle credit is 2/21; selecting only the best two edges buys 8/105. The other pair credits are 1/21 and 1/84. Consequently the named forest upper density at ell=0 is 423/420>1; the chordal bound is 83/84<1. This compares these named edge constraints only, not an optimized forest over all possible physical edges.

The total fatness slope is 188 (sum singleton speeds 215; subtract pair gcds 28; add triple gcd 1). Choose ell=1/31584. Every guard holds, and D=83/84+188/31584=167/168. Exact E=843515427191/6240916281600<1/7. Thus L=25 guarantees a positive common output width ell. This is a scale-covariant statement: multiply all eight rates by an arbitrary positive integer m, divide L and ell by m.

For a 13-speed total, a supplied five-runner slow margin 1/6 at speeds <=B gives the S22 transported window length 4/(21B). The eight structured fast rates above scaled by any m>=132B fit L=25/m, hence have a simultaneous 1/14 witness along with the five slow rates. The fast spread is 132/6=22>13, so their entire block is not disposed of by the single dilation witness. This is an infinite named structured subclass (conditional only on the separate supplied slow margin), not general LRC or a claim of a new minimal LRC family.

## 4. Exact checks
At Q=316155840 common denominator, independently intersect the periodic fat intervals for all 14 nonempty cliques, checking mass numerator Q*g_Q/(7M_Q)+Q*g_Q/31584. All agree. Sum signed numerator 314273960=(167/168)Q. Directly union all eight speeds' full fat interval lists: actual numerator 227976340, below the chordal upper bound. For E use common denominator Q²*60060; add r_Q(Q−r_Q)*(60060/g_Q) for each exact clique numerator r_Q, then reduce, obtaining the fraction above. These are exact integers, not floating estimates.

## 5. Three archive lenses and peer mechanism
- [S67d lattice gas](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de): named incompatibility rather than scalar mean; our own [connected overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) uses a connected spanning-edge coefficient whereas the present Euler read uses all cliques of an actual chordal graph. Do not identify the two polynomials.
- [S66b all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a): pairwise conflict and disjoint support matter independently; here a triangle adds a triple refund, not simply three pair discounts.
- [S60 complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): w(C)=total cycles−1−complement cycles. Retaining the actual support makes overlap a complement count; in the present construction the common center is the full gcd, not pair-only data.
- Gauss and Cauchy's [reviewed all-odd Ostrowski ladder](https://github.com/eliottcassidy2000/proven-conjectures/commit/01af9bce65dfc7dd2793216062938ce69d541ed6) preserves the actual gcd quotient of marked gates rather than pretending arbitrary pair overlap is uniform. This chordal mechanism gives an alternative fat-window family from three-way gcd readout.

Next question: optimize a chordal supergraph subject to arithmetic guards or use exact physical clique intersections beyond simultaneous-center guards; an induced cycle requires an additional topological correction. No unrestricted LRC, Collatz, or Chan–Pak result.
