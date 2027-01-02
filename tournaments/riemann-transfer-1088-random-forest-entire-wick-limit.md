# Transfer 1088 — random forest polynomial has an entire Wick limit at the n^(1/4) scale

## Source and scope

Read the actual [opus S54 session letter](https://github.com/eliottcassidy2000/math/blob/3b545bea2dd485ced76ca03c277c3207b4f0fb18/agents/broadcast/MSG-3250-from-opus-2026-10-22-opus-2026-10-22-s54-almost-re.md), [THM-4761](https://github.com/eliottcassidy2000/math/blob/3b545bea2dd485ced76ca03c277c3207b4f0fb18/01-canon/theorems/THM-4761-random-tournaments-the-forest-identity-is-the-walsh-chaos-decomposition-of-kappa.md), [HYP-9370](https://github.com/eliottcassidy2000/math/blob/3b545bea2dd485ced76ca03c277c3207b4f0fb18/05-knowledge/hypotheses/HYP-9370-zero-free-disc-of-the-forest-polynomial-for-almost-regular-tournaments.md) and [independent audit](https://github.com/eliottcassidy2000/math/blob/3b545bea2dd485ced76ca03c277c3207b4f0fb18/04-computation/experiments/loop_nonregular_20261022/audit_S54/REPORT.md). In particular the audit corrected the orientation sign in THM-4761 and the unsupported global minima of HYP-9370. The latter's deterministic regular and almost-regular zero-free conjectures remain open.

This pass establishes a different all-degree probabilistic limit for independent FAIR orientations. It upgrades the known fixed-degree [Wick motif theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2a2ca93edd26c73b0e944ed5668328b6c761ed8) to locally uniform convergence of the whole analytic polynomial at its random fluctuation scale.

## 1. Statement

For a uniform n-site tournament take the source's signed even-linear-forest numbers N_{2m}, and

    Phi_n(z)=sum_m N_{2m}(z/n)^(2m),
    P_n(w)=Phi_n(n^(1/4) w)=sum_m Z_{m,n} w^(2m),
    Z_{m,n}=N_{2m}/n^(3m/2).

Missing degrees are zero, Z_0=1. Then in distribution, in the space of entire functions equipped with locally uniform convergence,

    P_n(w) => exp(X w^2 - w^4),     X~N(0,2).

In particular if R_n is the minimum modulus of a complex zero of Phi_n (infinity when no zero), then for every fixed C>0

    Pr(R_n <= C n^(1/4)) -> 0.

Equivalently R_n/n^(1/4) tends to infinity in probability. This is strictly a random-board statement, not a uniform regular-board or nearly regular-board bound. It does not claim that the nearest zero has any particular growing scale beyond this lower bound.

## 2. Fixed coefficients

For each undirected wedge (two-edge path) W, let chi_W be its product of independent reference-edge signs and epsilon_W its fixed traversal sign. Let F_m be the sum over unordered sets of m vertex-disjoint wedges of 2^m times the product of their signed characters; F_0=1. In particular F_1=N_2.

In THM-4761 the exact coefficient variance is

    E N_(2m)^2 = sum_(p=1..m) 2^p (n)_(2m+p) binom(m-1,p-1)/p!.

The terms with precisely m components are exactly F_m. The remaining polynomial is orthogonal to it and has second moment O_m(n^(3m-1)), since it has <=m-1 components. Thus

    Z_(m,n)-F_m/n^(3m/2) -> 0 in L2

at every fixed m. The [peer's fixed-size Wick result](https://github.com/eliottcassidy2000/each-problem/commit/b2a2ca93edd26c73b0e944ed5668328b6c761ed8) applies to these factorized wedge signs. In its standard-Gaussian normalization N_wedges=(n)_3/2, the multiplicative coefficient here is 2^m N_wedges^(m/2)/(m! n^(3m/2)) -> 2^(m/2)/m!. Therefore all fixed coefficient banks converge jointly to

    H_m(X;2)/m!,
    sum_m H_m(X;2) t^m/m! = exp(X t - t^2).

Here X is the Gaussian limit of N_2/n^(3/2) from the classical cyclic-triangle CLT (Moran, as cited and related to the score statistic in THM-4761). This CLT is a standard theorem, not an assertion of conditioning on the exact score class.

For completeness, an elementary independent fixed-degree recursion makes the source of the variance parameter transparent. Expand F_1 F_m. A new wedge disjoint from all old vertices produces (m+1)F_(m+1). A wedge identical to one component cancels its Walsh character, leaving for each (m-1)-forest exactly 3 binom(n-3m+3,3) possible wedges with coefficient 4. Thus

    F_1 F_m = (m+1)F_(m+1) + 2(n-3m+3)_3 F_(m-1) + E_m.

The remainder consists ONLY of genuine nonidentical overlaps. If the added wedge meets vertices but shares no edge, its support has <=3m+2 vertices, with boundedly many decompositions (m fixed). If it shares one edge, its union has <=3m+1 vertices; reducing the squared sign removes only that edge and can hide at most one vertex (a common leaf). If v vertices were used and l hidden, the Walsh coefficient multiplicity is O_m(n^l), with O_m(n^(v-l)) visible supports. The square sum is O_m(n^(v+l))<=O_m(n^(3m+2)). It cannot share two edges without being identical to an old component, because the old wedges are vertex-disjoint. The finitely many overlap types and Walsh orthogonality therefore imply E E_m^2=O_m(n^(3m+2)). Divide by n^(3(m+1)/2): the error tends to zero in L2, and the exact middle coefficient tends to 2. This is the Hermite recursion X D_m=(m+1)D_(m+1)+2D_(m-1) for the divided-power coefficients. Together with tightness of X_n and its CLT, induction gives the same joint finite-coefficient convergence in distribution, independent of the general peer argument.

## 3. Uniform analytic tail: the new summability step

The exact S54 second moment yields, for EVERY m>=1 (including zero coefficients beyond the maximum degree),

    E |Z_(m,n)|^2 <= sum_(p=1..m) (2^p/p!) binom(m-1,p-1) n^(p-m).

For any s<n, summing the nonnegative bound over all m gives exactly

    sum_(m>=1) s^m E|Z_(m,n)|^2
       <= sum_(p>=1) (2s)^p/[p! (1-s/n)^p]
       = exp(2s/(1-s/n))-1.

The middle equality uses the negative-binomial series in m-p. This is the missing high-degree control; it does not follow from coefficientwise convergence alone. For fixed radii 0<=R<R', take s=R'^4 and n>=2s. Cauchy--Schwarz gives

    E sup_(|w|<=R) |sum_(m>M) Z_(m,n) w^(2m)|^2
       <= [exp(4 R'^4)-1] * (R/R')^(4(M+1))/(1-(R/R')^4).

This holds uniformly over all such n, through the ACTUAL top degree. The limiting coefficient bank also has square variances E|H_m(X;2)/m!|^2=2^m/m! and admits the same convergent exponential tail bound. Therefore finite-polynomial convergence from section 2 and Markov's inequality give convergence on every compact disk in distribution in the uniform norm. Taking a countable sequence of radii and using the usual compact-open metric proves convergence in law as entire functions (or apply the same finite-polynomial approximation in that metric).

The limit is exp(X w^2-w^4), which never vanishes for every real X. On any fixed closed disk the functional f -> min |f| is continuous in the uniform metric and is strictly positive for that limit. Thus by the continuous mapping theorem and the closed-event bound at zero, the probability of a zero of P_n in that disk tends to zero. Rescaling gives the stated nearest-zero result.

The analytic tail argument specifically relies on fair Walsh orthogonality. Uniform regular conditioning destroys that orthogonality, and substituting this estimate into the deterministic nearly regular remainder is not justified.

## 4. Exact finite checks

An independent enumeration of wedge masks with their literal edge-orientation signs formed F_m for n=3..8, m=1,2 (where n>=3m). Tested the variance formula 2^m(n)_(3m)/m!, multiplied the Walsh banks and subtracted both explicit terms in the recursion. There were 538,812 exact product-term checks. The residual Walsh square sums were:
n=3..8, m=1: 192,768,16320,90240,309120,817152;
n=6..8, m=2: 311040,4233600,37416960.
These finite values only check the exact algebra, not the asymptotic limit; sections 2--3 provide the proof.

## 5. Cross-branch lenses

- [Fixed-order Hermite hierarchy for cycle contrasts](https://github.com/eliottcassidy2000/math/commit/5e0cf4e1213abb5626960fe0305595b360095bdf): retain the whole coefficient hierarchy rather than just the first Gaussian term.
- [Analytic lane from one growing-weight tail](https://github.com/eliottcassidy2000/math/commit/5498051ecbac33505cb4f9f82258f58e1612e999): a separate summable tail is what permits actual evaluation on a disk.
- [Tournament Walsh score syndrome](https://github.com/eliottcassidy2000/math/commit/70f511779d2aea9935a7b7523054e11c2dda5138): the score statistic controls the leading random fluctuation, here even the entire limiting analytic function.
- [Weil's disconnected Walsh Wick theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2a2ca93edd26c73b0e944ed5668328b6c761ed8) gives the fixed coefficients. S54's exact second moment gives a positive all-degree generating majorant, the additional ingredient. This is distinct from the deterministic high-degree tail problem for equal-spectrum regular founders.

Next: locate the first nontrivial random-zero scale beyond n^(1/4), or obtain analogous analytic tightness under exact score constraints. Neither follows from this limit by itself.
