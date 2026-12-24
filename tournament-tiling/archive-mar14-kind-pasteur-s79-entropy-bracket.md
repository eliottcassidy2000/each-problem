# A lower as well as upper entropy bound for the scalar H

Source: [March 14 S79](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f). Its small-n entropy rate near 0.27 cannot persist. A clean pair of bounds for uniform labelled tournaments is

    −log₂(1−1/168+O(1/n)) ≤ I(T;H(T)) ≤ log₂(n!)−n−(1/2)log₂ n+O(1).

In particular the information per orientation bit is O(log n/n), not a positive constant. The bounds do not determine the entropy order within that interval.

Upper bound: because H is deterministic the mutual information is the entropy of the odd integer H. Write Y=(H−1)/2 and add independent U uniform on [−1/2,1/2). The disjoint unit intervals give differential entropy h(Y+U)=H_entropy(Y) exactly. The Gaussian maximizes differential entropy at the same variance: compare densities by nonnegativity of relative entropy. Therefore H_entropy(Y)≤½ log₂(2πe(Var(H)/4+1/12)). Now insert S73's exact variance asymptotic, Var(H)=(n!/2^(n−1))²(2/n+O(n^−2)). This improves the full-range bound by roughly n bits and preserves the separate half-log variance term.

Lower bound: use a collision argument independent of any residue conjecture. The normalized quadratic projection Q is a homogeneous Rademacher chaos of degree two. The fourth-moment inequality E[Q^4]≤81 E[Q²]² is not by itself an anti-concentration result at every atom; it does furnish a constant upper bound below one on the largest atom by the following centered argument. For independent T,T', let D=Q(T)−Q(T'), so Var(D)=2Var(Q) and E[D⁴]/Var(D)²≤42 by independence and the 81 bound. Paley–Zygmund gives P(|D|≥√Var(Q))≥1/168. By the S73 residual variance bound and Chebyshev, the chance that the pair of residuals in magnitude matches √Var(Q) is O(1/n). Hence P(H(T)≠H(T'))≥1/168−O(1/n). Collision entropy then lower-bounds Shannon entropy by −log₂(1−1/168+O(1/n)), a positive constant for sufficiently large n.

The fourth moment bound follows directly by two applications of the two-point L²→L⁴ norm bound for the Rademacher noise operator, tensorized by Minkowski: ||T_{1/√3} f||₄≤||f||₂. A homogeneous quadratic scales by 1/3, yielding ||Q||₄≤3||Q||₂. This quantifies what the archive's empirical energy/entropy correlation can and cannot support.

Roots S73 exact variance, S75 conditioned observer, S54 loss of discrete information under moments. Shannon S282 reconstructs exact support in a special bank; the generic concentration argument here controls entropy without claiming any comparable support reconstruction.
