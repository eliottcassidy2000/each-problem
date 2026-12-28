# The analytic multinacci index has an exact transcendence law

Source [S18q](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5) interpolates the multinacci roots as a dimension axis. There are two different useful coordinates, and their arithmetic is sharply different.

For 1<x<2 define the natural continuous index
[
P(x)=\frac{-\log(2-x)}{\log x},\qquad D(x)=P(x)-1.
]
It satisfies x+x^{-P(x)}=2, so at the ordinary p-nacci root ρ_p it reads P=p. This is exact at all integer rungs, but is not a Hausdorff dimension of a tessellation.

**Theorem 1 (arithmetic dichotomy).**
* The archive's piecewise-linear interpolant is algebraic exactly when x is algebraic, since its slopes and intercepts on each segment are algebraic. Fractional dimension does not imply transcendence there.
* For the analytic interpolant, every rational 1<x<2 gives a transcendental P(x). If x is algebraic, P(x) is either rational or transcendental, never algebraic irrational. Conversely for rational p>1, the unique inverse x in (1,2) is algebraic irrational; for algebraic irrational p>1 the inverse is transcendental.

Proof: if x and p=P(x) are algebraic and p irrational, Gelfond–Schneider makes x^{-p} transcendental, contradicting x^{-p}=2-x. The classical theorem is stated in [Niven, Irrational Numbers, Theorem 10.1](https://doi.org/10.5948/9781614440116.011). If p=u/v>1 is rational in lowest terms, then x^u(2-x)^v=1, an integer polynomial equation. If also x=a/b were rational in lowest terms, this would imply a^u(2b-a)^v=b^(u+v). Both a and 2b−a are coprime to b; b>1 (since no integer is strictly between 1 and 2), contradiction. Thus rational p gives algebraic irrational x, and rational x gives irrational, hence transcendental p. This is a deduction from a classical transcendence theorem, not a new transcendence criterion for arbitrary constants.

**Theorem 2 (exact continuous ladder and accumulation scale).** P is analytic, strictly increasing, maps (1,2) onto (1,∞), and its inverse satisfies as p→∞
[
2-x(p)=2^{-p}+\frac p2\,2^{-2p}+O(p^2 2^{-3p}).
]
Moreover the entire right-hand expansion admits positive coefficients
[
\varepsilon(t)=\sum_{m\ge1}\frac{1}{m2^{m-1}}\binom{(p+1)m-2}{m-1}t^m,\qquad t=2^{-p},
]
where ε=2−x(p), and generalized binomial coefficients are used for real p>1.

Proof: P(x) is the quotient of integrals from 1 to x of 1/(2−s) and 1/s. This is a weighted mean of the strictly increasing s/(2−s), hence strictly increasing, with endpoint limits 1 and ∞. The inverse follows. Write ε=t(1−ε/2)^(-p). Lagrange inversion gives the displayed coefficients; the real inverse branch has ε<2/(p+1). To see convergence at the stated t, the coefficient ratio from the gamma-function formula (or Stirling asymptotics) gives radius t*=2/(p+1)·(p/(p+1))^p, strictly greater than t=2^-p since y(1−y/2)^p is maximized at y=2/(p+1)<1 and has value t at y=1. The small branch therefore gives ε=2−x(p). For large p, f(2t)=2t(1−t)^p>t and 2t<2/(p+1), hence ε<2t. Uniform Taylor expansion for ε=O(t) yields ε=t+(p/2)tε+O(p²t³). First ε=t+O(pt²), then substitute back to obtain the formula. At x→2, P(x)=log_2(1/(2−x))+O((2−x)log(1/(2−x))), so the accumulation is logarithmically singular, not a proof of infinite geometric dimension.

These results give an intrinsic arithmetic coordinate for the recurrence, separate from the archived linear choice and from geometrical curvature. Neither evaluation at x=2 nor the positivity of its recurrence polynomial proves a tournament extremal statement.

Three archive lenses: [dimension axis](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The peer's [height-weighted local law](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) similarly suggests preserving exact local scale before interpolation.
