# C071: the whole fixed-degree Gaussian collision lower-bound ladder fails on infinitely many square shells

Corpus lines 30803–31251 proposes the primitive Gaussian detector and the lower bound v_m(2−w_m), where for odd nonsquare m, w_m=r2(m)/8 is the number of open eighth-wedge norm sites and v_m=r2*(m)/8 counts primitive ones. This can be extended exactly to a full Bonferroni hierarchy, with a rigorous obstruction to proving Legendre using any fixed odd truncation without additional filtering.

For integer D≥0 define W_D(m)=0 if w_m=0, and otherwise
 W_D(m)=v_m Σ_{j=0}^D (−1)^j binom(w_m−1,j).
For w_m=1 the value equals v_m, and this is exactly one iff m is a split prime, zero otherwise: by the sum-of-two-squares formula, w_m=1 and a primitive orbit require one split prime of exponent one and no inert factor. For w_m≥2 the finite alternating binomial identity gives
 W_D(m)=(−1)^D v_m binom(w_m−2,D).
Consequently odd D gives a legitimate pointwise lower bound for split primality and even D an upper bound. D=1 is the source's v_m(2−w_m). The bounds are exact on multiplicity w≤D+1. They are not uniform certificates for short intervals when D is fixed.

## Fixed-odd-degree obstruction
For every fixed odd D,
 (log X/X) Σ_{1<m≤X, m odd nonsquare} W_D(m) → −∞.
In particular the corresponding shell lower bound is negative on infinitely many complete square shells. Proof: choose a fixed k≥1 such that 2^k−2≥D. Form squarefree m=Pq where P is a product of k distinct primes 1 mod4 each at most X^(1/(4k)), and q is prime 1 mod4 in (X/(2P), X/P]. Then P≤X^(1/4), q>X^(3/4)/2, so each m has a UNIQUE such decomposition, designated by its largest prime. Every representation of m is primitive and w_m=v_m=2^k, by the Gaussian norm factorization. Hence W_D(m)=−2^k binom(2^k−2,D)≤−1 on this bank.

By the classical prime number theorem in the fixed progression 1 mod4, for sufficiently large X there are ≫ X/(P log X) choices of q, uniformly in P as the argument tends to infinity. The fixed-progression harmonic prime sum diverges (indeed it is asymptotic to (1/2)log log X). Summing products of k distinct reciprocals gives ≫_k (log log X)^k: deleting repeated choices costs O_k((log log X)^(k−2)) using convergence of Σ1/p², or partition the primes into k disjoint large banks each with comparable harmonic mass. Thus the negative contribution alone is ≫_D (X/log X)(log log X)^k. All other composite terms are nonpositive, while the positive contribution is at most the number of primes ≤X, O(X/log X). This proves the claimed divergent normalized loss.

Take X=J², so the odd nonsquares are exactly the disjoint open square shells (plus no square boundary terms). If eventually each shell's sum were nonnegative, the partial totals would be bounded below, contrary to the theorem. The same conclusion holds even after adding the complementary inert-prime indicator from the tournament parity selector, since its positive contribution is only O(X/log X). Thus the full fixed-degree lower bound cannot be eventually positive on every shell. This is not a disproof of Legendre; it tells us precisely why a proposed certificate must filter the multiple primitive orbits or use an adaptive degree.

## Surviving construction
A multiplicity cap w≤D+1 makes the odd truncation exact on those retained norms. Therefore a certificate that specifically counts prime-like low-multiplicity sites and supplies a nonnegative omitted-tail contribution (or discards the high multiplicity terms by an independently validated filter) avoids the obstruction. The circle's total error estimate alone cannot supply such a filter. The prime power correction is orthogonal to this obstruction: all negative witnesses above are squarefree.

Three archive lenses: [chorded circle wedge](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [pair-deck cubic collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50). The [adaptive adjacent-pair moment dual](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) is an analogy for choosing the filter from physical multiplicity information rather than a fixed truncation level.
