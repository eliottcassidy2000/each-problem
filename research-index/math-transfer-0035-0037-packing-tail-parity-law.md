# Math transfer 35–37: the packing tail alternates between false and true log-concavity

- [35 / S17](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917) opens the interlacing line as a sharper observer than a scalar height.
- [36 / S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) records earlier small-order interlacing and the within-score self-converse comparison.
- [37 / S18b](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f) corrects the sampling: full interlacing fails at order seven. The stated self-converse comparison remains a finite n=4,5,6 result, not an all-order maximizer claim.

## Any fixed imbalance; all fixed tail depths

Fix nonnegative integers u,v, and write p_j for coefficient j of the packing polynomial of C3[TT_m,TT_(m+u),TT_(m+v)]. Its degree is m, since any cycle uses all three shores and m disjoint transversal triangles are possible. For any fixed d≥1, let S=u+v+3d. Then as m→∞,

    p_(m-d)^2 / [p_(m-d-1) p_(m-d+1)]  is Θ(1/m) if S is odd,
    p_(m-d)^2 / [p_(m-d-1) p_(m-d+1)]  is Θ(m)   if S is even.

In particular the penultimate comparison eventually fails for every *even* total imbalance u+v, regardless of how large those fixed offsets are; it eventually holds at that position for odd total imbalance. At the next position the answer switches. This does not claim a uniform onset when u,v,d grow with m.

Proof: let C(X,Y,Z) be the odd-cycle exponential series from [the unequal-inflation generating function](https://github.com/eliottcassidy2000/each-problem/commit/75960ca6d5876850d08b95da415f5631c8c9c711). Factor C=XYZ·T. The constant term of T is 1, other monomials have even total degree, and its quadratic part is

    Q2=(X²+Y²+Z²)/6+(XY+YZ+ZX)/4.

Indeed degree-five cycles have one run per shore, so the coefficient comes from expanding the product of three exponential-minus-one factors through degree five. With s=X+Y+Z and common factorial M=m!(m+u)!(m+v)!,

    p_(m-d) = M/(m−d)! · [X^d Y^(u+d) Z^(v+d)] e^s T^(m−d).

Put q=floor(S/2), epsilon=S mod 2. This coefficient after extracting M/(m−d)! is a polynomial of degree exactly q in m−d, with positive leading constant

    (1/q!) [X^d Y^(u+d) Z^(v+d)] s^epsilon Q2^q.

The largest possible number of nonconstant T factors is q. At that order only quadratic T terms fit, and e^s supplies the remaining epsilon degree. The coefficient is positive: after removing any one occurrence if S is odd, pair all remaining occurrences arbitrarily; Q2 contains all six quadratic monomials. Every other binomial contribution has lower degree. In the adjacent coefficient ratio, the factorial multiplier tends to 1, and the exponent of m is 2 floor(S/2)−floor((S−3)/2)−floor((S+3)/2), which is −1 for odd S, +1 for even S. This proves both claims.

Balanced penultimate check: the leading constants at d=0,1,2 are 1, 3/4, and 31/864, so p_(m−1)^2/(p_m p_(m−2)) is asymptotic to 486/(31m), consistent with [Cauchy's exact balanced formulas](https://github.com/eliottcassidy2000/each-problem/commit/cb7c3121ada7b6510b6e8bc41f0987748efafb9c). His finite balanced onset and this asymptotic unbalanced law are different assertions.
