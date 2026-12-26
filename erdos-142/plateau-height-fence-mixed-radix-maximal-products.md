# Erdős #142: a plateau height fence for every mixed-radix product of maximum parents

Let [s,e] be a **complete** constant block of r₃, with n∈[s,e]. Take d≥2 maximum parents in length n, translated to have minimum zero. At integer radices M_i greater than the diameter of the preceding digit alphabet (so every digit fits), use weights 1, M_0, M_0M_1, … . If the full mixed-radix product is AP-free and n<e, then
```
every M_i ≥ e,
width ≥ 1+(s−1)(1+e+⋯+e^(d−1)).
```
In particular, for fixed d the set of ordinary sizes n where **no** product of d maximum parents fits AP-free in length n^d has lower natural density at least 2^(1−1/d)−1, and lower logarithmic density at least 1−1/d. For any d=d(n)→∞ the obstruction holds on a natural-density-one set of sizes. For d=2 this is at least sqrt(2)−1 in natural lower density, even after allowing arbitrary safe larger bases and maximal-parent compression. These are product-class obstructions only; there is no conclusion about the sign of r₃(n^d)−r₃(n)^d or either signed mean.

## The named adjacent carry

Let D(A)={a+c−2b:a,b,c∈A} with repeated digits allowed. Each maximum parent has width at least s. Since n<e, adding the point one step to the right of its maximum would otherwise beat r₃(e), so this forces −1∈D(A) by replacing the hypothetical new maximum in the resulting three-term equation with the old maximum. Reflect the entire argument to get +1∈D(A) as well. This is the [forced unit-sign plateau lemma](./plateau-extremizers-force-both-carry-signs.md).

Now fix an adjacent radix M_i. If diam(A_i)<M_i<e, adding M_i to A_i would fit within a length-e interval and would beat its unchanged optimum cardinality. It must be the largest point of a progression: M_i=2b−a with a,b∈A_i. The anchor 0∈A_i gives −M_i∈D(A_i). Since +1∈D(A_(i+1)), the two weighted defects cancel on these two digits; take zero defects on all other digits. Mixed-radix injectivity gives a literal nontrivial AP, contradicting legality. This prices the actual radix, not only the case M=n of the [signed product gate](./signed-multidigit-carry-gate-and-corrected-square-census.md). With every M_i≥e and diam(A_i)≥s−1, the width formula follows.

## Density count on real plateaux

Always e<2s: take an extremizer of length s, normalize its minimum to zero, and add 2s−1. This new site is beyond the largest possible 2b−a from the original parent and fits in length 2s. Therefore n<( (s−1)e^(d−1) )^(1/d) is sufficient for the obstruction, excluding the right endpoint if necessary. Apart from O(1) sites per plateau (uniform for fixed d), this includes its initial segment from s to s(e/s)^(1−1/d). Its relative length is bounded below by 2^(1−1/d)−1 by concavity on 1≤e/s≤2. An incomplete final plateau cannot reduce the initial segment's relative fraction. The number of encountered plateaux is at most r₃(X)+O(1)=o(X), so rounding errors have zero natural density. When d(n)→∞, comparison to each fixed d is legitimate, since (s−1)e^(d−1)/n^d is increasing in d for n<e.

For the logarithmic strengthening, apply the [mesoscopic shell stability](./mesoscopic-partition-stability-and-oscillatory-control.md) to actual densities r₃(L)/L. Outside zero density of dyadic shells, s,e both within a factor two of n have relative densities 1+o(1) of each other. Their cardinalities are equal, so e/s=1+o(1). Thus short relative plateaux carry full logarithmic density. On each such plateau, comparing the threshold and both endpoints shows the asymptotic relative fraction of its logarithmic weight lying in the certified initial segment is ≥1−1/d−o(1) (and tiny plateaux incur the same O(1) rounding). The total harmonic weight of the O(1) discarded sites per plateau is o(log X): by partial summation the cumulative counting function of starts is r₃(X)=o(X), so Σ_start≤X 1/start=o(log X). This proves the stated lower logarithmic density. No assertion that entire exceptional shells have natural density zero is used.

### Three archive lenses
- [Longest-component witness branching](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2833-L2841) suggests using the one named outside point that makes each otherwise speculative carry compulsory.
- [Gap quantization by an arithmetic denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36650-L36656) motivates replacing a qualitative packing obstruction by the literal height threshold.
- [Local product carrier atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56040-L56049) distinguishes a valid local encoding from the number of values it fits into a fixed physical interval.
