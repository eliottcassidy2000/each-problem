# Rank-one shared-clock stages: commutator mass forces angular dispersion

This complements the [two-dimensional binary-stage realization](https://github.com/eliottcassidy2000/each-problem/commit/1594ec709b5602eb2e1294d729e0ecc41689a445) and [all-root no-two-port factorization](https://github.com/eliottcassidy2000/each-problem/commit/7540814249c719b5c79e35aa1cbf4b14ad3b6c05). It quantifies a real geometric penalty for exact physical Schur realization: every degree-budget realization of the all-p phase wall must use a nontrivial spread of projection directions relative to *every* orthogonal pair.

Let real rank-one orthogonal projections P_j onto lines at angles alpha_j in R², j=1..D. Set U_j(z)=I-P_j+zP_j and f(z)=e^T U_D(z)...U_1(z)e for a real unit vector e. At any saturated z=e^(i theta), the full unitary product sends e to f(z)e. Differentiation and that equality give
[
zf'(z)/f(z)=\sum_j\|P_j U_{j-1}(z)\cdots U_1(z)e\|^2.
]
At 1 this is sum ||P_j e||². Telescoping conjugations by the earlier unitary matrices gives the quantitative comparison
[
D_f(z):=|zf'(z)/f(z)-f'(1)|
\le |z-1|\sum_{i<j}\|[P_j,P_i]\| .
]
Indeed U_i^*P_j U_i-P_j=U_i^*[P_j,U_i]=(z-1)U_i^*[P_j,P_i], and all other conjugations are unitary; take expectations in e.

For rank-one lines in R²,
[
\|[P_i,P_j]\|=\tfrac12|\sin(2\alpha_i-2\alpha_j)|.
]
Writing Z=sum exp(4i alpha_j) gives the **exact fourth-harmonic identity**
[
\sum_{i<j}\|[P_i,P_j]\|^2=(D^2-|Z|^2)/16.
]
Proof: in the line basis of P_i, the off-diagonal entry of P_j is half the displayed sine, and the commutator is the corresponding real skew matrix. Use sin² x=(1-cos 2x)/2 and the expansion of |Z|². Cauchy–Schwarz now yields, for a nontrivial saturated phase,
[
1-\big|Z/D\big|^2
\ge \frac{16 D_f(z)^2}{D^2\binom D2|z-1|^2}.
]
In particular the minimum over all orthogonal reference pairs (angle phi/2 and its perpendicular) of mean squared doubled-angle deviation is
[
\min_\phi D^{-1}\sum_j\sin^2(2\alpha_j-\phi)
=\frac12(1-|Z|/D).
]
Thus the contact mismatch gives a direct lower bound on angular dispersion even when the underlying physical one-clock polynomial has a two-dimensional passive implementation.

## Application to the all-p wall with degree-optimal budget
For p>=2 take
[
q_p(z)=(1+z^p)/2+\epsilon(z^p-1)\sum_{l=1}^{p-1}z^l,
\qquad\epsilon=1/[8(p-1)] .
]
It is real Schur: writing z=e^(i theta), t=p theta/2 and h=sum z^l=e^(it)H with H real and |H|<=p-1, the squared modulus is cos²t+sin²t(4epsilon²H²-4epsilon H cos t)<=cos²t+(9/16)sin²t. It equals 1 at all pth roots. At the first nontrivial root its angular derivative differs from the value at 1 by p²epsilon. Its degree is 2p-1 and the binary-stage construction realizes it with exactly D=2p-1 stages (fewer binary degree-one stages cannot produce that degree).

By the preceding contact inequality, S=sum ||[P_j,P_i]|| >= p²/[16(p-1)sin(pi/p)] >=p²/(16pi). Since D<=2p and binom(D,2)<=D²/2, every such degree-budget real rank-one realization satisfies
[
1-|Z/D|^2\ge 1/(128\pi^2).
]
Hence for any reference angle phi the mean sin²(2alpha_j-phi) is >=1/(512 pi²)>1/8192. In particular at least a fraction 1/16384 of its stages have sin²(2alpha_j-phi)>=1/16384. This very conservative rational bound is uniform in p, and excludes collapse onto any single commuting orthogonal pair of lines. Increasing the number of stages beyond the degree budget may weaken the bound, exactly as the explicit D-dependent expression indicates.

This identifies a literal fourth-harmonic angular register behind the noncommuting 2-to-3 clock transition, complementary to pair counts or a scalar endpoint moment. It is not an assertion that the actual signed IV two-change recurrence can be realized by these projection factors; it quantifies the price only for the explicit model polynomials.
