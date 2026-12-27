# A quantitative inverse bound for the Erdős #142 cubic phase defect

This is a conditional inverse estimate for the square-profile stage of the [signed-power route](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Assume, without claiming it, that the actual interval maximum r(n)=r₃(n) gives
```
f(n)=ln(n/r(n))+d ln ln n−B=(ln n)^α C(log₂ ln n)+o(1),
```
where α>0 and C is positive, continuous and one-periodic. Put a=log₂3, M=max C, V=Var(C), κ=α ln2, and
```
D = ∫₀¹ (C(t+a)−C(t))²/C(t) dt.
```
For every continued-fraction denominator q of a,
```
||C−mean(C)||₂ ≤ (q−1)√(MD)/2 + 6V/q.
```
Moreover V≤2κM for the actual interval maximum, and with η=||C−mean(C)||∞,
```
||C−mean(C)||₂² ≥ (η²/4) min(1/2,η/(2κM)).
```
In particular for fixed α,M, as D↓0, the uniform phase oscillation is O((ln(1/D))^(−2/3)). The estimate can be evaluated more sharply with any known denominator q, and does not require a Diophantine theorem or a regularity assumption on the derivative of C.

## Keep actual partition structure in the limiting profile

Partitioning an N-interval into n-intervals gives r(N)≤ceil(N/n)r(n). Hence g(N)≥g(n)−ln(1+n/N), where g(n)=ln(n/r(n)). Take log-scales log₂ ln n=m+t and log₂ ln N=m+t+h with any fixed h>0, using integer rounding. After division by (ln n)^α the correction d ln ln n and the rounding terms vanish. Thus C(t+h)≥2^(−αh) C(t). The function ln C(t)+κt is nondecreasing and increases by κ over a cycle, so Var(ln C)≤2κ and V≤2κM. Also C(t+h)≥C(t)−κMh. A positive extreme deviation therefore remains at least η/2 on the forward interval of length min(1/2,η/(2κM)); a negative one has the same property backwards. Integrating its square proves the uniform estimate.

## Convert the signed cubic test to an inverse bound

Writing E₃(n)=f(n⁹)−f(n³)²/f(n), the profile gives
```
E₃(n)/(3^(2α)(ln n)^α) =
   C(t+2a)−C(t+a)²/C(t)+o(1),     t=log₂ ln n.
```
The phase integral is exactly −D by shift invariance and completing the square. Equivalently the normalized discrete average over X≤n<X², with weights 1/((ln 2)n ln n), tends to −D: this interval spans one phase cycle, and its maximum mesh tends to zero. This does not assert a bound for the dossier's original signed arithmetic mean.

For a convergent p/q, the points t+ja, 0≤j<q, are within 1/q of a permuted q-grid. Their interval discrepancy is at most 6/q, by charging only sites within 1/q of either endpoint and the ordinary grid rounding. Integrating against a bounded-variation function gives uniform error at most 6V/q between its orbit average and its phase mean. Meanwhile ||C(·+a)−C||₂≤√(MD); telescoping and averaging bound the L² difference between C and its q-point orbit average by (q−1)√(MD)/2. This proves the first estimate.

The elementary integer gap |3^q−2^p|≥1 yields |qa−p|≥1/((ln 2)max(3^q,2^p))≥1/(2 ln 2·3^q), since a convergent has |qa−p|<1. Consequently the successor denominator is <2 ln 2·3^q. Choose the largest q≤D^(−1/4); it is at least a constant times ln(1/D), giving the displayed logarithmic modulus after the uniform estimate. When D=0, either the same bound along all convergents or continuity and irrational shift invariance directly forces C constant.

This sharpens the distinction in the [mesoscopic stability result](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) between detecting exceptional scales and bounding the coefficient. It is a quantitative inverse implication, not a proof that D tends to zero, that the profile exists, that either signed mean vanishes, or that the fixed-length equivalent holds.

Three archive lenses:
- [Dyadic near-balance exact phase](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/shannon-erdos-dyadic-near-balance-exact-log-phase.md): a limiting exponent need not determine the periodic coefficient.
- [Marked FCC sheet](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/littlewood-pollock-fcc-five-distinct-density-one.md): phase restrictions should be charged on the actual carrier rather than on an unconditional average.
- [Dyadic rib seam lattice](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/gilbreath_dyadic_rib_phase_exact_seam_step_20261214.md): retaining the named return gives a quantitative discrepancy bound rather than merely eventual transport.
