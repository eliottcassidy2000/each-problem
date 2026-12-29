# Three Hardy-type problems are one marked mod-four hyperbola board

The owner's angular prompt asks to merge Gauss circle and Dirichlet divisor problems with a third arithmetic problem. A rigorous choice for the third is the signed divisor sum with a product character. It gives a literal two-by-two incidence register, with independent checkerboard information analogous to our named return-pair marginals. This formulation supplies exact conditional equivalences, not a new exponent estimate.

For real x>=1 let
`
D(x)=sum_{mn<=x} 1,
C(x)=sum_{mn<=x} chi_4(n),
P(x)=sum_{mn<=x} chi_4(m)chi_4(n),
`
over positive integer m,n, where chi_4(a)=0 on even a, +1 on 1 mod4, -1 on 3 mod4. D is the usual divisor summatory function. By Jacobi's two-square formula r2(k)=4 sum_{d|k} chi_4(d), the integer lattice count inside radius sqrt(x), including origin, is 1+4C(x). The third sum is P(x)=sum_{k<=x} chi_4(k)d(k), a signed divisor problem; its Dirichlet series is L(s,chi_4)^2. Its main term is zero and the trivial hyperbola bound is O(sqrt(x)): split at sqrt(x), each chi partial sum has absolute value at most one. We call the common x^(1/4+epsilon) estimates the three target discrepancy bounds, without claiming a named conjecture or priority for every formulation.

Remove even coordinates to define D_oo(x) and C_oo(x), with exact identities
`
D_oo(x)=D(x)-2D(x/2)+D(x/4),
C_oo(x)=C(x)-C(x/2).
D(x)=sum_{r>=0}(r+1)D_oo(x/2^r),
C(x)=sum_{r>=0}C_oo(x/2^r).
`
The inverse sums terminate if the sub-argument is below 1; they follow by extracting powers of two from both coordinates, or from the unweighted coordinate alone for C.

Now let A_{uv}(x) count positive pairs mn<=x with m=u,n=v mod4, u,v in {1,3}. Symmetry gives A_13=A_31. Exact inversion of the four signed readings yields
`
A_11=(D_oo+2C_oo+P)/4,
A_13=A_31=(D_oo-P)/4,
A_33=(D_oo-2C_oo+P)/4.
`
Indeed the total is D_oo, the row and column signs each C_oo, and the product of the two signs is P. This is an ordinary Walsh transform of a named physical board, not a continuous angular approximation.

## Exact equivalence of discrepancy assertions

Put c=2 gamma-1. The natural predicted main terms are
`
M_D=x(log x+c),             M_C=pi*x/4,
M_oo=x(log x+c+2log 2)/4,   M_Coo=pi*x/8.
M_11=x(log x+c+2log 2+pi)/16,
M_13=M_31=x(log x+c+2log 2)/16,
M_33=x(log x+c+2log 2-pi)/16.
`
For any fixed exponent b>0, up to O(x^epsilon) factors, the simultaneous three estimates
D-M_D=O(x^b), C-M_C=O(x^b), P=O(x^b)
are **equivalent** to A_uv-M_uv=O(x^b) for all four cells (constants may depend on b). In one direction use the exact linear formulas. In reverse sum/difference the cell errors to obtain the D_oo,C_oo,P estimates, then the dyadic inverse formulas; the error series converge because sum(r+1)2^-rb is finite. Extending main-term sums below argument 1 contributes only O(log x), admissible for b>0. Direct sums of the geometric and weighted geometric series recover M_D and M_C. The same reasoning works for b=1/4+epsilon for every epsilon>0.

In particular the Gauss circle discrepancy is equivalent to
`
A_11(x)-A_33(x)=pi*x/8+O_epsilon(x^(1/4+epsilon)).
`
The divisor discrepancy is equivalent to the total of the four cells after its main term. The independent checkerboard A_11+A_33-2A_13=P requires its own control. Even knowing both marginal readings to a given error does not algebraically control the checkerboard: adding delta to both diagonal cells and subtracting delta from both off-diagonal cells preserves the first three readings. Whether physical arithmetic prevents such discrepancies is a separate theorem. This parallels the [signed checkerboard return-fiber result](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) and the [exact Cassidy angular precision](https://github.com/eliottcassidy2000/each-problem/commit/230f3bfbe73007030ce3fe9ef51c2f38141c1e54): the angular calibration does not by itself control any of the signed cell errors.

Three historical lenses: [Hardy-Littlewood modular inverse discrepancy](https://github.com/eliottcassidy2000/math/blob/bf0d4da59223ec071d858f747ded9cacd6f32d44/research/hardy-littlewood-deficit-modular-inverse-discrepancy.md), [Farey gap race](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [cube floor reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/collatz_mod6_20260917_floor_sums_odd_functions.py). The relevant transfer is not a numerical echo: it is an invertible finite transform and a convergent dyadic reconstruction at the target exponent. It relates the three arithmetic questions; none of their sharp unconditional bounds follows here.
