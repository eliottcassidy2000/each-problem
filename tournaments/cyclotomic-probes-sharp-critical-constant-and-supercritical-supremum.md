# Exact extremal constants for cyclotomic probe conditioning

Use the [odd antisymmetric probe bank](https://github.com/eliottcassidy2000/each-problem/commit/eb27af2a04f2f7bf92a2c42f11d7f805e4382f32), M_s(m)=Σ r^(-s)U_r, where U_r is residue pushforward by multiplication by r. The [prime-power layer law](https://github.com/eliottcassidy2000/each-problem/commit/5f3ad845ab2df5e332b8c0d2b9cd7163c3c9f2d5) gives the critical worst-case order (log log X)^2. The leading constant is
```
max_(3≤m≤X, m odd) κ₂(M_(3/2)(m))
    ~ [e^(2γ)/(3 ζ(2))] (log log X)^2 .
```
For every s>3/2 there is also an exact supremum, with δ=s−1/2:
```
sup_(m odd≥3) κ₂(M_s(m))
 = Π_(p odd) (1+p^(−δ))/(1−p^(−δ))
 = [(1−2^(−δ))/(1+2^(−δ))] ζ(δ)^2/ζ(2δ).
```
In particular its divergence as s↓3/2 is asymptotic to 1/[3ζ(2)(s−3/2)^2]. The constant with e^(2γ) is for a **modulus** cutoff at criticality, not for a cutoff in the order s.

## Exact local ceiling and simultaneous saturation

For p|m, ∥U_p∥₂≤√p, so the condition cost of I−p^(−s)U_p and that of its inverse are both bounded by K(p^(-δ)), where K(b)=(1+b)/(1−b). Here “condition cost” means the ratio of its largest to smallest singular value, not a bound on each inverse norm individually. For p∤m, U_p is unitary, giving the smaller cost K(p^(−s)). Submultiplicativity yields the universal Euler-product upper bound whenever it converges.

For lower bounds use a finite set of odd primes containing 3 and raise their exponents to a common large value A. As in the depth law, on ordinary p-slots retain the normalized valuation indicators. On the anchor 3-slot, instead of just its last shell, retain one normalized **signed mod-3 unit vector on every nonzero valuation shell**: coefficients +1/-1 according as the unit digit is 1/2. Every prime other than 3 acts by its character scalar there. Multiplication by 3 shifts the first A−1 vectors to their next shells with coefficient √3, and annihilates the final vector. This keeps antisymmetry without giving up the anchor's own norm growth.

On each slot take a plane-wave vector with constant modulus on a length-(A−1) initial segment. By choosing its successive phases, the phased local shift has approximate eigenvalues both +√p and −√p, with residual norm at most √p·√(2/(A−1)) from the two endpoints. Therefore its corresponding factor has largest singular value ≥1+p^(−δ)−O(p^(−δ)/√A) and smallest singular value ≤1−p^(−δ)+O(p^(−δ)/√A). The two vectors can differ because the condition number multiplies the two extreme costs. None touches the exceptional radial terminal self-loop. These bounds are uniform over p and over the anchor's character phases. Tensor the slots: outside primes act as scalars so they cancel, local condition numbers multiply, and the lower product differs from Π K(p^(-δ)) by a log error O_s(A^(−1/2) Σ p^(-δ)). At s>3/2, first let A→∞ on each finite prime set, then exhaust odd primes. This exactly matches the universal upper bound.

## Critical modulus budget and rigidity

At s=3/2, for any m≤X put Y=log X. The factors p≤Y cost at most Π_(3≤p≤Y)K(1/p). Unit primes p>Y have total log cost O(Σ_(n>Y)n^(−3/2))=o(1). The remaining divisors p>Y contribute log cost O(Σ_(p>Y,p|m)1/p)≤O(log X/(Y log Y))=o(1), irrespective of their exponents.

For the lower bound take Y=(log X)/(log log X)^4 and A=⌈(log Y)^2⌉, and m=Π_(3≤p≤Y) p^A. The crude bound log m≤A Y log Y already gives m≤X for large X. The aggregate approximate-eigenvector cost is O(A^(−1/2) Σ_(p≤Y)1/p)=o(1). Since log Y~log log X, the upper and lower budgets give the same leading constant. [Mertens' original product theorem](https://doi.org/10.1515/crll.1874.78.46), applied via K(1/p)=(1−p^(−2))/(1−p^(−1))², supplies e^(2γ)/ζ(2); omission of p=2 divides by 3.

In fact asymptotically maximizing moduli at criticality must have v_p(m)→∞ for each fixed odd p. Omitting p altogether loses the fixed ratio K(p^(−3/2))/K(1/p)>1. For any bounded positive exponent, even allowing arbitrary unit phases from the other CRT factors, the norm/Neumann ceiling is strict: equality in the triangle bound for I−p^(−3/2)U_p would force a local eigenvalue of modulus √p, whereas the p-adic pushforward has spectrum contained in {0,1}. The set of unit phases is compact, so the deficit is uniform across the bounded exponents and the external phases. This is a necessary constraint on near-maximizing moduli, not a statement about attainable integer tournament histograms.

## Archive sources
- [Critical-row Mertens correction](https://github.com/eliottcassidy2000/math/commit/f7a17c3c478d5ef9c012d04c6463d3fa5e00caee) illustrates why a bounded log error cannot fix an Euler-product constant.
- [Primorial winding budget](https://github.com/eliottcassidy2000/math/commit/e3926deaabe4eb4e53444a68cdc3c5887e9a5c09) separates a physical logarithmic resource bound from the choice of local factors.
- [Deep Pollock pencil contacts](https://github.com/eliottcassidy2000/math/commit/b54cfdbb6ffc1d5ffbfe2af1c831776e3fc1b038) is the contrasting case where extra prime-power depth forces a collision, while here deep shells buy approximate singular vectors.
- [Squarefree versus prime-power resource atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/4bc134234c342e9840fa54fd154bfe4b8dd1986f) motivates varying the available depth as well as the set of primes.
