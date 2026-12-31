# Transfer 3406 — hypergraph-degeneracy safe-torus certificate and finite relative gap chart

Actual recovered [kind-pasteur:2026-07-05:S14, SESSION-LOG L27498–27514](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27498-L27514) separates extremizer uniqueness from the second-value gap and points to relative spectra. Read [Jain–Kravitz, Relative Lonely Runner spectra, Theorem 1.1 and Corollary 1.2](https://arxiv.org/html/2411.12684v2#S1.SS3): their structured description concerns lines in a fixed two-dimensional proper torus, with finitely many exceptions. It does not by itself classify all 12-speed tight or second-value families. The new result below gives a concrete class of relative tori which can be excluded from the historical gap, even when codimension is large.

## 1. Ordered support load theorem

Let H be a connected full-coordinate-support subtorus of T^r of dimension d. Choose any independent coordinate character basis of size d (a Q-basis, not necessarily integral). Rational expressions for the remaining k=r-d coordinate characters in this basis give nonempty supports S_1,...,S_k subseteq [d]. Repeated supports are distinct marked hyperedges. Choose an ordering of the d basis variables, and assign each remaining coordinate to the LAST variable appearing in its support. Let l_i be the number assigned to variable i.

For any h with 2h(l_i+1)<1 for every i, the Haar measure of the strict h-safe cube on H obeys the uniform lower bound

    Haar_H(all coordinates strictly h-safe) >= product_i (1-2h(l_i+1)).

Proof: choose integer N clearing the rational denominators of the dependent characters. The chart t in T^d whose independent coordinate values are N t_i and dependent coordinate values are integer linear forms y_j=sum a_ji t_i, with support S_j, maps onto H. This follows either using a rational inverse of the original independent character basis on the real tangent space or by equality of rational relation lattices; the image is a d-dimensional connected subtorus with exactly the same linear relations. Consequently uniform independent t_i push forward to Haar. The independent-coordinate constraints ||N t_i||>h each have measure L=1-2h. 

Choose variables in the named order. Once earlier t's are fixed, all l_i newly completed dependent forms are nonconstant integer affine functions of the single next variable t_i, so each excludes exactly 2h of the whole t_i circle. Including the independent coordinate itself, at most 2h(l_i+1) total measure is excluded. This bound holds for EVERY selection of earlier variables, so integrating successively proves the product. No assumption of independence of the dependent coordinates, no rational resonance atlas, and no height cutoff enters. Endpoint equalities have measure zero because every coordinate is nonzero. If maximum load is K, we get clearance at least 1/[2(K+1)] by compactness, and strict above any smaller target uniformly.

This is different from our [S1 codimension theorem](https://github.com/eliottcassidy2000/each-problem/commit/c6c7b098f08d93389bf72ed48d1e692681b0ead4): total rank may be large while the ordered load stays small. In particular arbitrarily many dependent forms can be handled at a fixed clearance when they have sparse named supports.

## 2. Exact hypergraph degeneracy compiler

For a nonempty subset R of basis variables, degree of i in R counts only incident marked hyperedges contained wholly in R. Define degeneracy K* = max_{nonempty R} min_{i in R} degree_R(i). This equals the minimum possible maximum last-variable load over all orderings.

Lower bound: in any ordering the last variable of R owns every one of its incident edges wholly inside R. Upper bound / compiler: repeatedly take a minimum-degree vertex in the remaining induced hypergraph, place it LAST among the remaining variables, remove it and all incident edges. Its actual last-variable load equals that degree. Thus maximum chosen degree=K*, as in the standard graph-degeneracy proof but with literal repeated hyperedges. For any fixed H one may test every independent coordinate basis using exact rational linear algebra and run this greedy compiler. There is no optimization over continuous t in the certificate-generation step.

Examples:
* simple forest edge supports (one form per edge) have K*=1: clearance >=1/4 at every size, even if the event-dependency graph contains a huge star clique.
* simple cycle supports have K*=2: clearance >=1/6.
* repeated unary/edge supports are charged separately; they cannot be replaced by an unmarked simple graph.
* a fixed d=2 chart with a first variable owning at most five unary forms and the other owning at most five (mixed plus its unary forms) obtains strict clearance >2/25; the existence of such an order is checked by the two load pairs. For d=2 and r=12 these bounds can hold even with k=10.

## 3. Concrete uniform margin and relative-spectrum implication

For r=12 or 13, any H with a coordinate basis of support degeneracy <=5 has clearance >=13/160 (strict-safe Haar mass positive), with a simple numerical margin over 2/25: 13/160 - 2/25 = 1/800. At h=13/160, each factor is >=1/40, so the mass is >=40^(-d)>=40^(-r). Same chart supplies strict clearance above 1/14. This excludes the entire [1/13,2/25] band for H's own maximum, but not all lines lying in H.

To transfer to actual lines, choose a continuous nonnegative function f supported on the strict 2/25-safe cube, equal to one on the 13/160-safe cube, and bounded by one. Uniform polynomial approximation by a trigonometric polynomial with error <40^(-r)/4 gives a finite ambient frequency bank [-D,D]^r depending only r. If a line has precisely the same annihilating characters as H within this bank, its f average is positive exactly as in S1. This applies also to a modular line for sufficiently large primes by saturation and Cramer's-rule minor bounds from S1. Hence any actual or zero-free modular tuple without a strict 2/25 witness has an ambient bounded-relation torus whose EVERY coordinate Q-basis has a 6-core in the induced support hypergraph (K*>=6). This is strictly stronger than just high rank in some sparse patterns. It is a necessary obstruction, not a claim all dense cores are bad.

For a fixed two-dimensional H with a certificate, let M be an integer r-by-2 parametrization of H, and a primitive direction u=(u1,u2) index a line. A bad line must annihilate a nonzero pulled-back frequency w=M^T m, |m_i|<=D, that H does not annihilate; otherwise Fourier transfer clears it. In dimension two this forces u=+/- (w2,-w1)/gcd(w1,w2), so these exceptional directions form a finite explicit bank with ||u||_infty<=D max_{j=1,2} sum_i |M_ij|. For a fixed higher-dimensional H the same argument confines bad directions to a finite union of proper rational hyperplanes. This is a narrow exact finite exclusion in the sense of the relative-spectrum project; no claim about all two-dimensional tori or the full spectrum.

## 4. Relation to recovered S14

The source's consecutive-rung lemma tests a single named rational time; the support ordering instead exposes which dependencies can be paid as each free coordinate is chosen. Laurent or high-degree arithmetic complexity is irrelevant when the incidence chart has low degeneracy. A full gap proof would still need to handle high-load cores and prove that the exceptional line families are exhausted. Jain–Kravitz's article clarifies why the literature's relative-spectrum theorem cannot directly supply the missing 12-speed equality classification. 

Three archive lenses: [weighted collar meetings](https://github.com/eliottcassidy2000/math/commit/30e48623201a497d2fb68f2fd14a7c380f7788e6), [bounded prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). [Erdos's exact rank-five local obstruction](https://github.com/eliottcassidy2000/each-problem/commit/63a28fb2c0735b60ad64f7dbae091eb88576763a) uses a different integral subcircle construction, while our bound directly prices conditional coordinates. No global theorem asserted.
