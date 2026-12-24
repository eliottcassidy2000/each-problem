# The next square register forces superquadratic cubic gaps

**Theorem (unconditional, using Siegel's integral-point theorem).** For positive cubic blocks of lengths n+1 and n on one integer lattice, with an omitted gap g, every sequence of genuine solutions with n→∞ satisfies g/n²→∞. Thus even a *quadratic-order* gap is impossible along an unbounded sequence. The earlier bound g>36n²/√73 is strengthened to a non-effective superquadratic fence. We do not assert that any such separated cubic rows exist.

## Sources

- [Reflected pivot: gap slopes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reflected_pivot_gap_and_free_power_diagonal_20261209/GAP_SLOPES.md).
- [Cubic discriminant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reflected_pivot_gap_and_free_power_diagonal_20261209/CUBIC_DISCRIMINANT.md) supplies the exact quartic, t≥2, g²≤s²+8t³ and t<g/(3n). Unlike its separately stated fixed-n Siegel bound, the new curves below fix a square-displacement coordinate, not n.
- [Reciprocity circuit and fixed-ratio Pell](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reciprocity_circuit_gram_and_pell_ratios_20261209/README.md) explains why fixing a different coordinate can change an inverse from Pell to elliptic.
- [Fermat's full smooth-height signatures](https://github.com/eliottcassidy2000/each-problem/commit/ee3166180ebc0688b7c3a6c087b15b06b9dccff4) are a different model of finiteness by a full marked signature, not a scalar height bound.

## 1. A second integer displacement

Use the source's variables M=n(n+g+1), x=3M+g−t, t≥2, s=−3t(t−1)/2. Exact discriminant:
    D=(4g²+s)²+g²−s²−8t³.
A genuine solution has D a square, g²≤s²+8t³, and t<g/(3n). Suppose n→∞ and g≤Cn² along a subsequence. The old absolute lower bound gives g≥c n², and g²≤(73/16)t⁴ together with t<g/(3n) gives t=Θ(n). Consequently s=O(g), B=4g²+s is a positive integer for all sufficiently large n, and D=B²+O(g²) with D≤B². Its nonnegative integer square root is B−k, with k≥0 bounded by a constant depending only on C: k=(B²−D)/(B+sqrt D)=O(1). Pass to a subsequence where k is constant. Equating the squares now gives
    (8k+1)g²=(s−k)²+8t³,
or
    4(8k+1)g²=F_k(t)=(3t²−3t+2k)²+32t³.

The omitted square register therefore lies on one of finitely many *fixed* curves even while n grows. This is the actual reason why a bound for each fixed curve can exclude arbitrary bounded quadratic ratios.

## 2. Every fixed displacement is finite

At k=0, the formula gives (2g/t)²=9t²+14t+9. A rational square root of an integer is an integer. For t≥2, this expression lies strictly between (3t+2)² and (3t+3)². So k=0 is impossible.

At k>0 the quartic F_k is squarefree. To see this write A=3t²−3t+2k. A common root of F and F' cannot be t=0 (F(0)=4k²) or A=0. From F=0 and F'=0 we get 2tA'=3A, so k=t(t+1)/2. Substitution into F gives
    F=4t²(2t+1)².
The only remaining candidate is t=−1/2, which has k=−1/8 and contradicts k>0. Thus the smooth projective curve Y²=(8k+1)F_k(t) has genus one (degree-four squarefree double cover of the line). Siegel's theorem on integral points gives finitely many integral (t,Y), hence finitely many integral (t,g), since Y=2(8k+1)g. This contradicts t=Θ(n)→∞. The theorem follows.

This use of Siegel is unconditional but non-effective; it does not produce a uniform computational cutoff in n.

## 3. Explicit forbidden rails at the quadratic scale

For completeness the actual leading coefficient condition can be recovered. With g/n²→λ>0, the source equation t=g(g−t)/x−L₃/x², x=3M+g−t, L₃=M(M+g+2g²)/2 gives
    t/n → (2/9)λ.
Indeed x/(ng)→3, t/g→0, g/n→∞, and L₃/(ng³)→1. Thus s/g→−2λ/27. The fixed-displacement equation then gives
    λ=(27/2) sqrt(8k+1).
These are *all* candidate finite quadratic-scale limits before the elliptic finiteness test. The old leading absolute bound 36/√73≈4.21 sees none of this discreteness. The first formal rail 27/2 is impossible by the elementary k=0 argument. Every fixed rail, not merely that first one, is ruled out by the smooth-curve argument.

There is a further elementary check when 8k+1 is a square. For fixed k,
    sqrt(F_k(t)) = 3t² + (7/3)t + 2k + 16/27 + O_k(1/t).
The fractional parts of the displayed polynomial are 16/27,25/27,7/27 according to t mod3, uniformly separated from integers. Thus no sufficiently large t on such a rail works, without using Siegel. For other k the corresponding leading quadratic coefficient after division by sqrt(8k+1) is irrational, so this elementary argument alone cannot decide the rail.

## Boundary

The main new statement is an actual obstruction stronger than every constant times n², valid for unbounded widths. It does not exclude gaps of superquadratic growth and cannot be turned into a finite global search by invoking Siegel. The free symmetric cube-pair family in the adjoining archive still has interleaved bases and is not an exception. The new marked variable is the integer distance from the nearest quartic square candidate: fixing it turns a drifting height budget into the finite integral points of a fixed elliptic curve.
