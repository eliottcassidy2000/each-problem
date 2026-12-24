# S311: Gaussian symmetry fluctuations in the all-profile neutral ternary tower

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md). Independently fair B/D leaf labels on the physical C3 recursive tower produce exactly the same full path-slot polynomial at fixed height d. Source proves mean density κ and concentration. We prove a nondegenerate Gaussian limit and a convergent variance expansion without assuming independence of nested symmetry indicators.

Let E_d=log₃|Aut| and N=3^d be the leaf count. For height-j child class X let p_j(X) be its iid-label probability and e(X) its group exponent. Put s_j=Σ p_j^3, t_j=Σ e(X)p_j^3, μ_j=E[E_j], V_j=Var(E_j). The exact source recursion is
E_(j+1)=E_j^(1)+E_j^(2)+E_j^(3)+I(three child classes agree),
with independent children. Therefore
μ_(j+1)=3μ_j+s_j,
V_(j+1)=3V_j+s_j(1−s_j)+6(t_j−μ_j s_j).
The last term is the covariance of the equality flag with the sum of child exponents. It cannot be dropped. Indeed E[E_j^(1)I]=t_j, so Cov(sum,I)=3(t_j−μ_j s_j).
Consequently the exact variance density has the series
σ²=Σ_(j≥0) [s_j(1−s_j)+6(t_j−μ_j s_j)]/3^(j+1).
It converges absolutely because e(X),μ_j≤(3^j−1)/2 and max class probability M_j≤3^((3^j−1)/2)/2^(3^j) falls doubly exponentially, with s_j≤M_j². The series is not a sum of independent variances.

## L² truncation and Gaussian limit

At each height j+1 of nodes within a height-d tree there are N/3^(j+1) independent equality indicators, each Bernoulli(s_j), since their leaf supports are disjoint. Let F_(d,h) be E_d restricted to bottom h layers. It is a sum of N/3^h iid copies of E_h. For the centered scaled residual, Minkowski gives the uniform-in-d bound
||[(E_d−F_(d,h))−E(E_d−F_(d,h))]/sqrt(N)||₂
≤ δ_h:=Σ_(j≥h) sqrt(s_j(1−s_j)/3^(j+1)).
Thus δ_h tends to zero doubly exponentially as h increases. At any fixed h, the iid CLT gives (F_(d,h)−EF_(d,h))/sqrt(N)→N(0,V_h/3^h). The triangle inequality on L² yields |sqrt(V_d/3^d)−sqrt(V_h/3^h)|≤δ_h. The variance series therefore agrees with the limiting variance. For any fixed t, characteristic functions of the normalized centered E_d and F_(d,h) differ by at most |t|δ_h. First take d→∞ then h→∞; this proves
(E_d−μ_d)/sqrt(3^d) ⇒ N(0,σ²).
The same limit holds centering at κ3^d: μ_d−κ3^d is bounded by the omitted mean tail NΣ_(j≥d)s_j/3^(j+1)=o(sqrt(N)). This is a statement for iid colorings, not uniform ordinary isomorphism classes.

## Explicit positive variance certificate

Use A_0(z)=2, A_(j+1)=(A_j³−A_j(z³))/3+zA_j(z³). Orbit–stabilizer gives probability per class of exponent e as 3^((3^j−1)/2−e)/2^(3^j). Thus the exact numbers V_j/3^j at j=1,2,3,4 are approximately 0.0625, 0.057698567708, 0.056589231470, 0.056588342095. The last value is exactly
26796081298564858437163147986014255850140177793024 /
473526530495212545497993885800075698368522143924224.
This is between 0.056588340 and 0.056588344. It follows simply by forming the inventory coefficients A_4(e), summing e and e² against their integer multiplicities A_4(e)3^(40−e) with total 2^81, and dividing the variance by 81.

For the tail, M_3≤3^13/2^27<0.012; M_(j+1)≤3M_j³ by the child-triple orbit size. Hence M_4<0.000005184 and for j≥4, M_(j+1)≤M_j/2. This gives δ_4≤ M_4/sqrt(243)/(1−1/(2sqrt(3))) < 0.0000005. Since sqrt(V_4/81)<1/4, the variance density differs from V_4/81 by <0.000000251. In particular σ² lies between 0.0565879 and 0.0565888 (strictly positive); the central limit is nondegenerate. The first limiting mean density from the source is κ≈0.0958354311.

This analysis prices the *fluctuation* of a real automorphism exponent at identical counting polynomial. It does not show that an arbitrary numerical target admits a recursive tournament witness.

## Cross-index
- [S132 pure-blue runtime grading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S132.md): recursion levels can carry highly unequal costs despite the same terminal read.
- [S221 boundary-retaining compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S221.md): finite retained depth can be priced before taking a limit.
- [S284 ternary-host symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S284.md): variation in the actual group cannot be inferred from the scalar count.
- [Littlewood's joint endpoint Walsh rank](https://github.com/eliottcassidy2000/each-problem/commit/d405f32ce9bbfa13f29924cc4cfcf0563309d53c) keeps a pair register; here the extra covariance term detects the hierarchy that independent marginal indicators would miss.
