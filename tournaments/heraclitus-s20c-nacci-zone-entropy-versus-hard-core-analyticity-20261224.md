# S20c: k-nacci zones have finite information and do not give fugacity phase transitions

Chronological receipt 44, row 845, [S20c](https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795). The full reflection proposes exponentially shrinking zones between the multinacci constants, identifies them with thermodynamic phase transitions, and calls x=2 a ground state. Separate the exact scale from the physical interpretation.

## Exact arithmetic zone clock

For p≥2 define rho_p∈(1,2) by rho_p^p=1+rho_p+…+rho_p^{p−1}, and d_p=2−rho_p. Then d_p(2−d_p)^p=1, with the small positive root. Uniqueness above 1 follows from strict decrease of Σ_{j=1}^p x^{-j}. This also proves monotonicity in p.

We have 2^{-p}<d_p<2^{1-p}: at the two endpoints, d(2−d)^p is respectively less and greater than 1 (the upper value is 2(1−2^{-p})^p>1 by strict Bernoulli, since p2^{-p}≤1/2). Both are before its maximum at d=2/(p+1). With t=2^{-p}, the identity d=t(1−d/2)^{-p} and d=O(t) give
[
 d_p=t+(p/2)t^2+O(p^2t^3).
]
Indeed first d=t+O(pt²), then substitute in the first-order binomial expansion, whose remainder is O(p²d²) uniformly for large p. Lagrange inversion also gives the convergent series with coefficient [t^k]d=(1/(k2^{k−1})) binom(pk+k−2,k−1) (the inverse positive branch analytic up to t=(2/(p+1))(p/(p+1))^p; the evaluation 2^{-p} is strictly before that maximum). Thus widths d_p−d_{p+1}∼2^{-p−1}, ratio→1/2, as observed in the archive.

For 1<x<2 the exact threshold is A(x)=−log(2−x)/log x. The level p is passed strictly iff p<A(x), since the function (2−x)x^p exceeds 1 between 1 and rho_p and falls below 1 above rho_p. At x=2−2^{-r}, r≥2, one has r<A(x)<r+1: the first strict inequality is immediate; the second follows from 2(1−2^{−r−1})^{r+1}>1 by Bernoulli. Thus this dyadic precision reads the exact last passed level r, not an asymptotic classification.

Under uniform x∈[rho_2,2), the zone label P=p has mass w_p=(d_p−d_{p+1})/d_2, and Pr(P≥p)=d_p/d_2. Despite infinitely many zones, its Shannon entropy is finite. Comparing with geometric mass q_p=2^{−(p−1)} by relative entropy gives
[
 H(P)≤E(P−1)=1+sum_{p≥3}d_p/d_2<1+1/(2d_2).
]
Numerical value about 1.7625073 bits (bisection, not needed for the proof). So infinitely many possible labels are not infinite average information under the natural phase measure. In contrast a uniformly chosen label among the first K costs log₂K, but that is a different distribution.

## The literal hard-core cycle has no such positive transition

For a cycle with n≥3, the partition function is tr(M(x)^n), M=[[1,x],[1,0]], with eigenvalues λ±=(1±sqrt(1+4x))/2. For all x>0 λ+>|λ−| and the limiting pressure is log λ+, real analytic. The limiting occupation is (1−1/sqrt(1+4x))/2, susceptibility with respect to log x is x/(1+4x)^(3/2), and the correlation transfer modulus is |λ−|/λ+<1. At x=2 these are 1/3, 2/27, and 1/2; entropy per site in bits is log₂ λ+−occupation·log₂x=2/3, not zero. The close-packed ground-state density 1/2 comes only at x→∞. For finite n the zeros follow λ+/λ−=exp(i(2j+1)π/n), hence all finite zeros negative real x=−1/(4 cos²((2j+1)π/(2n))) on selecting one of each conjugate pair, excluding cos=0. In particular no positive threshold is approached even in the thermodynamic limit.

## The archived tournament interval packing itself is also analytic

For the literal disjoint odd-interval model in the [tribonacci OCF draft](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/03-artifacts/drafts/tribonacci-web-research.md), each singleton vacancy contributes z and each occupied odd-length interval at least 3 contributes x z³/(1−z²). The partition-function generating function on a line is
[
 F(z,x)=1/(1−z−x z^3/(1−z^2)).
]
This formula requires the specified interval model, not an identification of arbitrary tournament cycles or an unrestricted OCF theorem. For x>0 the function z+x z³/(1−z²) is strictly increasing from 0 to infinity on (0,1), so the unique positive root r(x) is simple. By nonnegative coefficients and triangle equality all other complex zeros of the denominator have modulus strictly larger: equality would require each nonzero summand to have phase zero, including z itself. Thus pressure −log r(x) is analytic for all positive fugacity. The expression x=(1−r)(1−r²)/r³ gives interval density
[
 x,d(-log r)/dx = 1/(3+r/(1−r)+2r²/(1−r²)).
]
In particular it is strictly less than 1/3 for finite x. At x=2 the denominator of F simplifies to 1−z−z²−z³, r=1/rho_3; this is a genuine exact algebraic coincidence of a growth rate and a special weight, not a nonanalytic change of phase.

The same proof works if allowed lengths are any nonempty fixed subset of integers ≥2 with convergent generating series up to the positive simple root, and a singleton vacancy remains. It is not a no-transition theorem for higher-dimensional or long-range interactions lacking that generating function. The proposed relation of Ising critical exponents to zone widths is not implied by this construction.

## Separate cross-archive lenses

* [Lee–Yang root curve for LRC](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/hypotheses/HYP-3109-lee-yang-root-curve-earmap.md): retain the actual root locus, not only a scalar PGF value.
* [Rule 30 Fibonacci fiber entropy](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/hadamard_rule30_all_depth_fibonacci_fiber_entropy_20261211.md): a positive eigenvector gives uniform exponential growth without asserting a phase transition.
* [Tribonacci OCF draft, corrected historical source](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/03-artifacts/drafts/tribonacci-web-research.md): the exact independent odd-interval packing sum, not the invalid generic clique-cutset factorization.

Lagrange's distinct finite-word and growing-window entropy laws likewise depend on the specified measure and scaling, not merely the count of possible outputs. The thermodynamic distinction is independent of the Collatz conjecture.
