# Closed-grid residual detects the measure-zero runner core exactly (S551o)

Source [oracle:2026-06-01:S551o](https://github.com/eliottcassidy2000/math/commit/b72cb107f42104be8d4efd04a0ff2f12f48b1b2a), HYP-2054, actual Vitali-wall source. The closed lonely set is not a nonmeasurable set. It is finite semilinear geometry, and a discrete grid asymptotic supplies precisely the endpoint correction lost by Lebesgue measure.

Let h=1/n in (0,1/2), let V be a nonempty finite bank of nonzero integer speeds, and S={t mod1: ||vt||>=h for every v in V}. Because 0 is excluded, S is a finite disjoint union in (0,1) of closed intervals [a_j,b_j], allowing singletons. All endpoints are rational with denominators dividing L=lcm_{v in V}(n|v|). Write C for the component count, mu for its measure, and
N(q)=#{0<=k<q:k/q in S}.

## Exact grid law and Euler residual

For every q>=1,

    N(q)=q mu + R(q),
    R(q)=sum_j [1-{q b_j}-(ceil(q a_j)-q a_j)].

Thus R(q) is L-periodic. In particular for every positive multiple q of L,

    N(q)=q mu+C.

Proof: for one closed interval the exact count is floor(q b)-ceil(q a)+1 (nonnegative even for a singleton). Subtract q(b-a) and sum disjoint components. At q multiple of L both fractional corrections vanish. This proves the formula, including point components and mixtures. The two successive aligned grids give both observables:

    mu=(N(2L)-N(L))/L,
    C=2N(L)-N(2L).

This is the Euler characteristic of the closed finite union. The original existence question is equivalent to C>0, not mu>0.

## Cesaro correction survives without aligned grids

Let d(x) be the reduced denominator of a rational endpoint. Over one period L, the mean of {q x} and of ceil(qx)-qx is (d(x)-1)/(2d(x)), since each fractional residue occurs equally often. Consequently

    (1/L) sum_(q=1)^L [N(q)-q mu]
       = (1/2) sum_j [1/d(a_j)+1/d(b_j)].

The right side is strictly positive iff S is nonempty, even when mu=0. A singleton contributes exactly the reciprocal of its denominator, not zero. This gives a precise arithmetic boundary observable, whereas the Lebesgue Fourier main term sees only mu.

If mu=0 all components are points. Denote by A(d) the number of safe times of reduced denominator d. Then N(q)=sum_{d|q} A(d), and Möbius inversion recovers A(q) exactly from the marked grid counts. Moreover by the pair-sum bank theorem [S548](https://github.com/eliottcassidy2000/each-problem/commit/399f49bf7b1c6ff1690f1d3900ca3e0d8f49efa0), every point has d<=2 max|v| and n|d. No actual large aligned grid is required to prove nonemptiness of the measure-zero case if small denominator candidates can be certified. The entire mass-zero set is recovered up to the numerators by that divisor register.

## Closed AP correction

For the speed set 1,...,n-1, the exact closed set is t=k/n with gcd(k,n)=1, not every k/n. Indeed at a safe t all n orbit points {jt}, j=0,...,n-1 are pairwise at distance >=1/n because their speed differences belong to the bank. Their cyclic gaps therefore all equal 1/n, so t is a primitive grid tick. Conversely each primitive tick gives the full regular grid. Thus N(q)=phi(n) if n|q, and zero otherwise, mu=0, mean grid residual phi(n)/n. The example n=6 has only 1/6 and 5/6, not all five nonzero sixths.

## Scope and connections

Vitali sets are genuinely nonmeasurable; nonempty zero-measure rational finite sets are measurable. The source's analogy is motivating, not a logical obstruction to using all measure-related methods. The residual above adds rational grid sampling rather than Lebesgue measure alone. No proof that C>0 for arbitrary speed sets follows.

Three archived lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). Compare the [peer's marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151): retaining the vertex names before averaging is analogous to retaining rational denominators here. The prior [absolute resonance tail](https://github.com/eliottcassidy2000/each-problem/commit/2692fe089f46b7273c65ffb06c77c2277eadf0c9) proves the measure identity, not positivity of C in its zero-mass core.
