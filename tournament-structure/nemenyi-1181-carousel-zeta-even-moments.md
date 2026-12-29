# A structural zeta–tournament bridge
Source [Opus S143](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054). The numerical equality 945=5 H(Paley7) does not by itself explain the zeta denominator. Instead an actual tournament spectrum produces every ζ(2k).

Let S be skew-sign adjacency of carousel T_n with n=2m+1, steps 1,…,m forward modulo n. Fourier character j gives eigenvalue 2iΣ_{r=1}^m sin(2πjr/n)=i(cos(πj/n)−(−1)^j)/sin(πj/n), by the geometric sum. Thus the nonzero pairs are ±i cot(π(2r−1)/(2n)), r=1,…,m. Denote their squared magnitudes a_r. Exactly
det(I−zS)=∏(1+a_r z²)=((1+z)^n+(1−z)^n)/2.
Indeed both polynomials have constant1 and roots ±i tan(π(2r−1)/(2n)), from (1+z)/(1−z) to the n-th power equal −1. Therefore the elementary symmetric polynomials are binom(n,2j). Newton identities yield every trace from integer coefficients; for k=3,
−tr(S^6)=2[binom(n,2)^3−3binom(n,2)binom(n,4)+3binom(n,6)].
At n7 this equals14154, different from H(Paley7) and from its zeta-denominator coincidence.

For fixed k≥1, normalized moment M_k(n)=2Σ(a_r/n²)^k. Since cot t≤1/t for 0<t<π/2, dominated convergence gives
lim M_k(n)=2(2/π)^(2k) Σ_{r≥1}(2r−1)^(-2k)=(2^(2k+1)−2)ζ(2k)/π^(2k).
For k=1,2,3 these are 1,1/3,2/15. Equating coefficient limits in the finite polynomial yields a purely rational recursion for ζ(2k)/π^(2k) (the determinant tends to cosh z). This is a precise spectral harmonic carrier, not a Hamilton count.

For k≥2 there is also a signed finite-size correction. Expand cot² t=t^-2−2/3+O(t²), so for fixed r, n²[(cot(π(2r−1)/(2n))/n)^(2k)−(2/(π(2r−1)))^(2k)] tends to −(2k/3)(2/(π(2r−1)))^(2k−2). Uniform domination by a constant times (2r−1)^(-2k+2) follows via boundedness of t^-2−cot²t on (0,π/2). Missing tail is O(n^(1−2k))=o(n^-2). Thus
M_k(n)=L_k−(2k/3)L_(k−1)/n²+o(n^-2),
where L_k is the above zeta limit. This is a true finite-lattice correction; the Hardy circle discrepancy is not implied.