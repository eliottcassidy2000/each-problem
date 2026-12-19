# Lighter abc witnesses on sparse sites, and an exact barrier to stitching them

The linked Foundation-0 upper theorems for #367 and #935 take `FCAbc` explicitly. [Shannon's height audit](https://github.com/eliottcassidy2000/math/blob/7ae2cbfceadbf81353875388a69fc4d59a93a434/research/erdos-367-935-abc-stencil-exact-height-budget.md) improves their consecutive logarithmic stencil to side weight 2^(l−1). Changing the sites can make the side weight as small as l. But even all overlapping proper sub-stencils cannot recover the missing radical exponent using their marginal inequalities alone.

## Exact moment condition and smaller witnesses

For fixed integer shifts, let A=∏(n+a_i) and C=∏(n+c_i), using lists of the same length W, with repeats allowed. Assume the two multisets differ. The logarithmic gap is O(n^(−l)) iff their first l−1 power sums agree. This is the Taylor expansion at infinity. It implies W≥l: if W≤l−1, Newton's identities already give every coefficient of the two monic product polynomials and the multisets coincide. At W=l, this is exactly an [ideal Prouhet–Tarry–Escott solution](https://www.daemonology.net/papers/pte.pdf), and the l-th sums differ by Newton's same argument. The two product polynomials then differ by a fixed nonzero integer constant. No novel PTE existence claim is made.

Explicit minimum-weight witnesses (translate both lists together if nonnegative shifts are desired):

| Order l | First list | Second list | Distinct sites |
|---|---|---|---|
| 3 | 0,3,3 | 1,1,4 | 4 |
| 4 | −5,0,0,5 | −4,−3,3,4 | 7 |
| 5 | −8,−7,1,5,9 | negatives of the first list | 10 |
| 6 | ±1,±9,±10 | ±5,±6,±11 | 12 |

The fifth-order row is the symmetric reflection of a zero-sum, zero-cubic Clebsch vector; even powers agree automatically. The sixth-order row has positive-half square sums 182 and fourth-power sums 16562 on both sides; odd powers vanish. In each case the same abc rearrangement as in the height audit gives radical ≥ const·n^(l−Wη/(1+η)) over the occupied sites (for the usual abc parameter η). The witness heights improve from the exponential binomial cost to W=l, but an unoccupied site does not inherit that gain.

A tradeoff already occurs at order four. No weight-four witness can occupy exactly five distinct sites. For five sites the unique order-four moment relation has alternating signs, since its coefficients are proportional to reciprocal Vandermonde derivatives. One side then has two distinct roots in its monic quartic, the other three; the quartics differ by a nonzero constant and have the same derivative. Multiplicities 3+1 on the two-root side give a derivative with one double and one simple root, hence only two monotonic branches, so a different level cannot have three distinct real roots. In the 2+2 case the two-root quartic is ((x−m)²−d²)², with m,d rational and d≠0. The other quartic must have its double root at the only remaining critical point m; its other roots would be m±√2 d, not rational. As a separate finite check, the exact primitive Vandermonde weights for all 163,185 five-site stencils of span at most 46 (smallest site 0) attain minimum 8. This finite result does not exclude weights 5–7 at larger spans.

## Exact ceiling for marginal stitching

Write x_i=log rad(n+i)/log n for the k terms. For fixed k, the normalized logarithm of the radical of any subproduct is Σ_(i∈S)x_i+o(1). Indeed any repeatedly counted prime divides some nonzero index difference <k, and all repeated radical factors together cost only O_k(1) in the unnormalized logarithm. A stencil on m occupied sites has cancellation order at most m−1 by the Vandermonde rank test. Even granting the limiting abc marginal Σ_(i∈S)x_i≥|S|−1 for *every* subset of size at most b<k, the exact minimum permitted total is k(1−1/b). Averaging all b-subsets gives this lower bound, and the constant vector x_i=1−1/b satisfies every stipulated marginal and attains it. No linear/nonlinear inference from just these inequalities improves this total, since the same vector passes all of them. It is a profile witness, not a construction of consecutive integers.

Thus even using all leave-one-out stencils falls short of the needed radical exponent k−1 by 1/(k−1). The polynomial or the global arithmetic condition must change: new marginal stencils alone are not a route to the exact #367/#935 upper exponent. This ceiling only concerns the stated input inequalities, not all uses of abc or all overlapping arguments.

## Three archive draws

- [Self-flip tournament census](https://github.com/eliottcassidy2000/math/blob/37ca61604276281685e81c6faa0a72e85aa8d370/05-knowledge/results/sf_n8_verification.out): drop a proposed extrapolation once the first exceptional width is known; here the five-site quartic proves that cheapest weights and narrowest support need not coincide.
- [Pascal waiting-room bounds](https://github.com/eliottcassidy2000/math/blob/491ee67d6c4dc51048d89fec2e2ede4540d79f7c/04-computation/amm12592_entry_reduction_boxeph.py): positive and negative mass get separate budgets. Here each side has W entries, so the logarithmic height uses W and not 2W.
- [Camion–Busch odd-cycle count](https://github.com/eliottcassidy2000/math/blob/af093952a4685dd06362b8536a220ceb92c7cc20/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md): aggregate counts missed disjointness data in the archive's floor test. Here the equal-profile extremizer pinpoints the missing cross-site arithmetic beyond the marginals.
