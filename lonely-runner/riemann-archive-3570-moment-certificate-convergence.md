# Exact convergence rate of the LRC covering-moment certificates

Archive rotation 6/5047, index 3570, opus S191 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/73850d87e464ed0eb11bb6fc860cc83f61533a9a) formalizes one-sided polynomial minorants as lower bounds on the GOOD mass. [S186 all-order Gram formula](https://github.com/eliottcassidy2000/each-problem/commit/60d360eaab6bade18a2d70195dfcbedf935370ae) gives the exact optimization at each degree.

**Theorem.** For a fixed integer-offset shape E (k distinct speeds, diameter D) and the W(x)=sum of positive gap excesses above 1/q on the circle, let mu=P(W>0), M=1-1/q, and B_n be the best degree-n moment minorant. Assume q>=2, W is nonconstant, and W vanishes somewhere. Then

    mu-B_(2d) = Theta_E,q((d+1)^(-2))
    mu-B_(2d+1) = Theta_E,q((d+1)^(-2)).

If W never vanishes, the certificate error is exponentially bounded in d, with exact bound (1-min(W)/M)^(2d) for even degree. (Constant W can be certified in two degrees if positive, or zero degrees if identically zero.) Thus the distinction between truly possible coverage and a positive global gap is detectable in degree convergence, not in a bare finite moment count.

**Proof and explicit constants.** Work with the pushforward law of W, separated as atom m0 at zero, positive atoms at distinct locations a_1,...,a_r, and density rho(w) supported on finitely many intervals. The density is piecewise constant: partition the circle at Farey collision points, and split when a gap crosses 1/q. On every resulting segment W=A+Bx with rational A and integer B; when B is nonzero pushforward length gives density 1/|B| on its image, otherwise a single atom. In particular C=sup rho<infinity.

By the endpoint Gram formula, error for degree 2d is the minimum of the integral over the positive part of the law of f(w)^2 with deg f<=d and f(0)=1. The zero atom cancels exactly. For odd degree 2d+1 use weight (1-w/M) on the positive part.

When W has a zero and some positive value, continuity and finite affine decomposition imply a segment running from zero to a positive value; hence rho>=c>0 on some (0,eps). Explicitly one may take eps=1/(qD) whenever such a segment exists: all collision or threshold-crossing endpoints have denominators dividing q*s with 1<=s<=D, and W at an endpoint is an integer multiple of 1/(q*s). The slopes of W have magnitude <=kD, so c>=1/(kD). Reduce eps to min(eps,M/2) for odd degrees.

For polynomials f of degree <=d with f(0)=1, the *exact* unweighted minimum of integral_0^l f(w)^2 dw is l/(d+1)^2. Indeed shifted Legendre polynomials P_j(2w/l-1) have norm square l/(2j+1) and endpoint value (-1)^j; the normalized endpoint reproducing kernel has energy reciprocal to sum_{j=0}^d (2j+1)/l. This proves lower bound c*eps/(d+1)^2 (halved for odd degree).

For the upper bound, for d>=r let f(w)=prod_i(1-w/a_i) times the degree d-r normalized uniform-interval endpoint kernel on [0,M]. It vanishes at positive atoms, and is one at zero. Put K=prod_i max(1,|1-M/a_i|)^2. Its positive continuous energy is at most CK M/(d-r+1)^2, and odd weight only decreases the cost. This yields matching exponent with fully explicit (possibly shape-dependent) constants. If W>=alpha>0 use f=(1-w/M)^d instead, giving the exponential bound. The proof uses the same interval positivity theorem as S186, not a new global lonely-runner assertion.

## Exact rational block illustration

Scaled error (mu-B_(2d))*(d+1)^2, from exact Farey integration and rational Gram solves, rounded for display:

|k|d=2|d=4|d=8|d=12|d=16|
|---:|---:|---:|---:|---:|---:|
|7|1.2187126|1.1626867|1.1830878|1.1926272|1.1949520|
|8|1.6110473|1.5774694|1.6860932|1.7152728|1.7224343|
|13|.8560309|1.0841830|1.2098046|1.2694820|1.3028532|

The computation uses the same exact block integrator and Gram solve as S186 through degree 32. It illustrates the proven rate exponent, not a claimed limiting constant. For k=7 the good mass is exactly one but isolated critical coverings still force the polynomial-degree penalty.

Crosslinks: [height versus precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) separates explicit size control from exact rank; [marked carry quartic / smooth square sieve](https://github.com/eliottcassidy2000/translations/blob/main/marked-carry-quartic-to-smooth-square-sieve.md) likewise uses a nonnegative moment majorant with individual profiles retained; [4: Berggren positivity coefficient](https://github.com/eliottcassidy2000/numerology/blob/main/4/README.md) is an independent quadratic-positivity echo, not a claimed equivalence. Fermat's [exponential MRB tail](https://github.com/eliottcassidy2000/each-problem/commit/93a59962daf5640d00a3f7b75cb0c076ec6eebf6) shows an exact contrast: analytic precision can be exponential if there is a fixed gap/sign regime, whereas the endpoint contact here enforces polynomial convergence.

**Next test.** Need a uniform shape-dependent density and positive-atom control, plus actual per-k minimum GOOD mass. Graded convergence for one shape cannot establish the required uniform density floor or the reach statement.

Cursor: 6/5047; next index 3571 S192. [Reconciled v2 manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
