# Adaptive Smith charts and the weighted congruence-fiber limit

2026-12-27. Extension of the [explicit dyadic fiber law](https://github.com/eliottcassidy2000/each-problem/commit/2428fba63fdee945c302fccdc17462bbbc2b4501) and [uniform marked-Smith stabilization](https://app.slack.com/archives/C0CR5PHT4LR/p1798373476970429) to varying and unbounded Smith defects. This is local polynomial-map geometry.

Let \(F:\mathbb Z_p^d\to\mathbb Z_p^d\) be an integral polynomial map whose Jacobian determinant \(P\) is not identically zero. Normalize both Haar measures to mass one. At a regular source \(x\), let \(s(x)\) be the largest Smith exponent of \(J_x\), and \(\nu(x)=v_p(P(x))\). Put \(s(x)=\infty\) on the critical set. On targets define
\[
 W(y)=\sum_{F(x)=y,\ P(x)\ne0}p^{\nu(x)},\qquad
 N_k(y)=\#\{x\bmod p^k:F(x)\equiv y\bmod p^k\}.
\]
The sum is interpreted nonnegatively, and is finite almost everywhere. Then
\[
 N_k=\mathbb E[W\mid y\bmod p^k],\qquad
 \|N_k-W\|_{L^1}\le2\,\Pr_x\{s(x)>\lfloor(k-1)/2\rfloor\}.
\]
The same bound controls the TV distance between the finite congruence histogram (uniform target residues) and the limit distribution of \(W\), since both values are integers and we can couple them with the same Haar target. If \(P\) has positive degree \(D\), the error is \(O_{F,p}(p^{-k/(2D)})\). A nonzero constant determinant gives exact stabilization at finite precision.

## Disjoint adaptive source charts

At a regular point take radius exponent \(r=s(x)+1\). Taylor gives
\[
 F(x+p^r h)=F(x)+p^rJ_x\big(h+p^rJ_x^{-1}R(h)\big)
\]
with \(R\) integral polynomial. The perturbation in brackets is \(p^{-1}\)-Lipschitz after subtracting the identity, so the bracket is a bijective isometry of the integer ball. The image of the chart is exactly \(F(x)+p^rJ_x\mathbb Z_p^d\). Also \(J_{x+p^rh}=J_x+p^r K(h)\) with \(K\) integral, and multiplying by \(J_x^{-1}\) shows a unimodular perturbation, so the full Smith profile is constant on the chart. Overlapping such adaptive source balls must therefore have equal radius and coincide. They partition all regular sources into disjoint named balls.

On one ball the map is bijective to its image coset. It sends Haar mass \(p^{-rd}\) to a uniformly distributed mass on a lattice coset of target measure \(p^{-rd-\nu(x)}\); isometry of the bracket and the lattice linear map give this directly. The density from that ball is thus \(p^{\nu(x)}\) times the indicator of its exact target coset. Summing over regular charts gives precisely \(W\). The critical set has Haar measure zero by the polynomial sublevel estimate below (or elementary Fubini). In particular \(\int W=1\).

## Finite precision and the error mass

For a target class \(y+p^k\mathbb Z_p^d\), its preimage is the disjoint union of exactly \(N_k(y)\) source classes modulo \(p^k\). Thus its pushforward mass is \(p^{-kd}N_k(y)\), which proves the conditional expectation identity.

An image coset from a chart with \(2s+1\le k\) is already determined modulo \(p^k\), since \(p^{r+s}\mathbb Z_p^d\) lies inside the image lattice. These charts contribute zero error. All other charts have total pushforward mass equal to their total source measure, so the triangle inequality and preservation of integrals under conditional expectation give the factor 2. If \(s\) is globally bounded by \(S\), there is consequently no error at all for \(k\ge 2S+1\), independently of whether the determinant valuation is constant.

For the quantitative rate, choose a primitive integral direction \(u\) where the top homogeneous part of \(P\) is nonzero: among vectors \((1,t_2,\dots,t_d)\) some works by nonvanishing of the dehomogenized polynomial. Completing \(u\) to a unimodular coordinate change, regard \(P\) on each parallel line as a degree-\(D\) univariate polynomial with the same nonzero leading coefficient \(a\). If \(v_p(P)\ge b\), factor over an algebraic closure and one root must lie within \(p^{-(b-v_p(a))/D}\) of the parameter. Each of those at most \(D\) root balls intersects \(\mathbb Z_p\) in a set of measure at most \(p^{-(b-v_p(a))/D}\). Integrating proves the bound, since \(s\le v_p(P)\) at every regular point.

## The exponent is sharp in general for the L¹ read

For \(F(x)=x^2\) at odd \(p\) (so \(D=1\)), the finite multiplicity on \(y\equiv0\bmod p^k\) is \(p^{\lfloor k/2\rfloor}\). A fixed positive proportion of this target ball consists of nonsquares (choose valuation \(k\) or \(k+1\) odd), where \(W=0\). The contribution to the \(L^1\) error is at least \(c_p p^{-\lceil k/2\rceil}\). Thus a universal faster exponent cannot follow from determinant degree alone for this metric. The unweighted number of genuine \(p\)-adic roots is not the finite-congruence limit; the Jacobian weights are essential.

## Archive parallels

- [Graded toric Jacobian images](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4): a local chart can read exactly a named image, not merely a volume bound.
- [Pascal–Hermite separators](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f): keep the weighted multiplicity of a physical source cohort, not just the number of projections.
- [Moment detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): separate the depth of the regular chart from the mass that escapes every fixed-depth description. Here that residual is the determinant sublevel set.

Nothing here asserts a global inverse, or a new solution to a Jacobian conjecture.
