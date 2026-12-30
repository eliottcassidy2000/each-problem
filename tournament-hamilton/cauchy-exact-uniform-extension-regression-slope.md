# The 2,3,6,15 exchange coefficient is exactly a factorial ratio

Transfer 1465, [opus S18b](https://github.com/eliottcassidy2000/math/commit/fac7a27f960774638ee59bcfe4d011c4da2fafb6), records the numerical ordinary-least-squares slope of ΔH on Δc₃ as 2,3,6,15 (last rung sampled) and asks for the arithmetic progression of successive growth ratios. This regression has an exact all-order formula under precisely the archived ensemble: the parent and all apex incident edges are uniform independent labeled tournaments, not a fixed parent or fixed apex score.

Let N=n+1 be the child order, H_m its Hamilton path count, C the number of new directed triangles incident to the added vertex. Write μ=E H_N=N!/2^(N−1). Then

OLS slope β_N = Cov(H_N−H_(N−1),C)/Var(C)
              = 8μ/[N(N−1)]
              = (N−2)!/2^(N−4).

The intercept is exactly zero. For N=4,5,6,7,8,9 the slopes are 2,3,6,15,45,315/2. The successive growth ratio β_(N+1)/β_N=(N−1)/2, giving the archive's 1.5,2,2.5 and the continuation. This is an exact population regression, not the claimed universal interaction coefficient in a different multivariate fit.

## Proof by a marked triangle under path tilt

For a fixed three-element subset S of child vertices, let X_S be its directed-cycle indicator. Under uniform tournaments P(X_S=1)=1/4. For distinct S,T the indicators are uncorrelated: disjoint edge sets are independent, and if they share exactly one arc, each conditional probability given that arc is still 1/4 and the other arcs are independent. Thus for C=Σ_{S containing apex} X_S,

Var C=binom(N−1,2)·3/16.

The measure weighted by H_N is equivalently: choose a uniformly random permutation of the N named vertices, force its N−1 consecutive arcs, and sample all other arcs uniformly. Every tournament occurs exactly H_N times in this construction, up to the common normalization. For three marked vertices, the forced path specifies at least two of their mutual arcs exactly when the three form a consecutive block in the permutation. The probability of this event is 6(N−2)!/N!=6/[N(N−1)]. In that event the forced arcs form a two-step directed path, so the triangle is cyclic with probability 1/2. Otherwise at most one of the three mutual arcs is forced and the triangle is cyclic with probability 1/4. Therefore

Cov(H_N,X_S)=μ · (1/4)·6/[N(N−1)].

For H_(N−1) this covariance with C is zero, because conditional on any parent the mean C is binom(N−1,2)/4. Sum over the apex triples and divide by Var C to obtain β_N. Finally EΔH=μ(1−2/N), and β_N E C=8μ/[N(N−1)]·binom(N−1,2)/4=μ(1−2/N). The intercept is zero.

## Interpretation

The factorial coefficient comes from the probability that three named sites occupy a single consecutive Hamilton block and from the count N!/2^(N−1), not from a phenomenological exchange constant. It can greatly grow while explaining a declining fraction of fluctuations; the separate parent-specific [apex covariance theorem](https://github.com/eliottcassidy2000/each-problem/commit/5a5ecd132079258d5d93eee1d34cb6738e92fe76) exhibits the additional named endpoint information that a scalar population slope necessarily loses.

This also gives the all-order Cov(H_N,c₃) in the *unconditioned* uniform ensemble by summing the marked triangle formula over all binom(N,3) supports. The result is an exact weighted-observer identity, aligned with the [Gibbs covariance](https://github.com/eliottcassidy2000/each-problem/commit/d200d9b11bff7b781912f26854f9fb2e07db8cc8) and the [actual two-tile ternary interactions](https://github.com/eliottcassidy2000/each-problem/commit/d4596acdb742685cc3a87998e5bf82afbcbc66e2), but does not prove a global tournament Hamilton extremum, asymptotic multivariate regression coefficient, or a mathematical physics model.
