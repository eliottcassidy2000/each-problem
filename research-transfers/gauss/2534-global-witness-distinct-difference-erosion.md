# Transfer 2534 — robust global witness erosion, distinct-difference tariff

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50770. S82 replaced the false 2/7 via-Vmax floor by the live 1/7 global witness. Keep that distinction. The following is a quantitative refinement of the *correct* event; it does not assume the uniform floor.

Let P be a finite positive integer set and E a finite distinct integer offset set containing zero. Put h=1/q, q>=3, with q=14 in the source. Let g(x) be the largest circular gap among {ex:e in E}; G={x: all ||px||>=h} and rho=measure(G intersect {g>2h}). Let D be the number of distinct positive differences between elements of E (not the number of pairs). For a singleton E, g=1 and D=0.

**Lemma.** For u,v>=0 with h+u<=1/2 and 2h+2v<1, the robust event
R={all ||px||>=h+u, g>2h+2v}
has measure at least rho-2|P|u-4Dv.

Proof: the loss on the safe side is contained in the union of {h<=||px||<h+u}, each of measure 2u by the measure-preserving integer circle multiplication. The loss on the gap side is contained in {2h<g<=2h+2v}. Except at coincidences of distinct phases (a finite null set), if E has >=2 sites the largest gap equals the clockwise distance of some ordered pair of distinct sites. For a fixed positive difference d either orientation is a uniform circular distance {dx} or {-dx}. The union of those two interval tests has measure at most 4v. All pairs with the same d give the same test. Union over D. The singleton has no loss. Thus the claimed bound. Strict / closed endpoint variations have measure zero except the singleton, which was handled separately.

A concrete improvement over pair counting: E={0,...,k-1} has D=k-1, whereas the naive number of tests is k(k-1). The erosion bound costs at most 4(k-1)v on this progression. If rho>0, choose u=v=rho/(2(2|P|+4D)) if denominator nonzero, further reducing if needed for the stated domain; then at least half the original positive mass survives. No assumption about decorrelation or a uniform density lower bound. This is a direct quantitative counterpart to the archive's moving marked boundary, not a proof of the conjecture.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/11830abaec15b78ed41558648819943ddbec87a6 — An arithmetic descent audit motivates naming the actual missing analytic obligation.
- https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77 — Quadratic ruler shortfall suggests quantifying width rather than merely positivity.
- https://github.com/eliottcassidy2000/math/commit/7dbe3550c3673b22e727d9fe92417594495d46f5 — Lucas/carry finite-place reduction separates distinct arithmetic labels from repeated representatives.
Peer: Ramanujan's forest Fisher tiers distinguish individual cut directions before averaging. Here repeated differences collapse because their oriented circle-distance tests are literally identical; no independence is assumed.
