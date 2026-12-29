# S71 transfer 394 — where hyperconcavity actually ends

Source [S71, HYP-3780](https://github.com/eliottcassidy2000/math/commit/7a761989a9663b6ecf48b17d298b627eb39efead). The covering construction has an exact reciprocal ladder and concave normalized Dedekind score. We prove its sharp self-concordance failure, an all-order finite-difference threshold, and an exact criterion for the *marked* odd-cycle polynomial to be Lorentzian.

## 1. Convexity is not self-concordance

Let f(x)=x−1+1/x, x>0 (or replace x−1 by a constant for a fixed Farey ray). Both have derivatives f''=2/x³, f'''=−6/x⁴. The standard self-concordance condition is |f'''|≤2(f'')^(3/2). Here its ratio is 3√x/(2√2). Thus it fails as soon as x>8/9, including the entire relevant integer ladder. Multiplying f by c scales this ratio by 1/√c, so on an interval with supremum b the exact required scale is c≥9b/8, and no constant scaling works on an unbounded ray. The archived inference from mere convexity to self-concordance is false.

There is a real repair rather than a metaphor. Put g(x)=f(x)−log x. Its ratio is (x+3)√x/(x+2)^(3/2)≤1, since (x+2)^3−x(x+3)^2=3x+8>0. Thus it is self-concordant. This does not make g a finite-parameter self-concordant *barrier*: the directional gradient-to-Hessian ratio is unbounded as x→∞ (for the affine x−1 term), or as x→0 even without that affine term. Finally the reciprocal epigraph itself has a genuine semidefinite lift:
\[
 y\ge x-1+1/x,\ x>0
 \iff \begin{pmatrix}x&1\\1&y-x+1\end{pmatrix}\succeq0.
\]
Homogenizing with z gives the invertible linear chart [[x,z],[z,y−x+z]] of the 2×2 positive semidefinite cone. The interior determinant has the standard −log det barrier, parameter 2; it is hyperbolic with respect to a point mapped to I. Explicitly along a symmetric direction whiten at the current positive definite matrix, and use |tr A³|≤(tr A²)^(3/2) and (tr A)²≤2tr A² to verify both inequalities. This is a rigorous optimization representation of the *value* ladder, not a relation to the hyperbolic triangle group (2,3,7) or a proof of arbitrary covering optimality.

## 2. All-order discrete curvature has an exact first failure

Write D(x)=x²−x+1 and r(x)=1/D(x). The normalized absolute Dedekind score from the archive is (1−r(x))/12. It is strictly increasing and strictly concave for x>1, since the numerator of its second derivative is −6x(x−1) (apart from the positive 12D³ denominator); positivity and concavity imply log-concavity. Therefore the observed low-order discrete inequalities hold on the entire integer range n≥2.

But the residual r(n) is NOT a completely monotone sequence (alternating finite differences), and its first sign failure can be read exactly. Put c=√3/2, ω=1/2+ic, and (a)_(m+1)=a(a+1)...(a+m). Partial fractions and induction on forward difference give
\[
 (-1)^m\Delta^m r(n)=\frac{2m!}{\sqrt3}\operatorname{Im}\frac1{(n-\omega)_{m+1}}.
\]
Its sign is the sign of sin Θ_m(n), where
\[
 \Theta_m(n)=\sum_{j=0}^m \arctan\frac{c}{n+j-\tfrac12}.
\]
These phases strictly increase without bound, by harmonic-series comparison, with increments <π/2. Therefore the first negative alternating difference is precisely the first m with Θ_m(n)>π. Infinitely many positive and negative signs recur. For the continuous derivatives the analogous phase is (m+1) arctan(c/(x−1/2)), so the first negative alternating derivative occurs at m=floor(π/arctan(c/(x−1/2))). The discrete budget can be much larger.

A literal integer sign check avoids floating angles. Starting A=1,B=0, multiply each factor (2(n+j)−1)+i√3:
\[
 (A,B)\mapsto((2(n+j)-1)A-3B,\ A+(2(n+j)-1)B).
\]
The sign of B at step j=m is precisely the difference sign. First negative orders at n=2,...,14 are 41,76,111,148,184,220,257,293,330,366,403,439,476. At the marked n=14 it is positive through order 475 and negative at 476 (integer numerator magnitude 1237 digits at 476). No numerical cancellation premise is needed.

Even the boundary grows with an exact continuum scale. On each interval [a,a+1], midpoint integration of c/x dominates arctan(c/(a+1/2)); its difference is ≤ c/(12a³)+c³/(3a³)=c/(3a³), by the second derivative bound and arctan y≥y−y³/3. Summing gives for n≥2:
\[
 c\log\frac{n+m}{n-1}-\frac{c}{2(n-1)^2}
 \le \Theta_m(n)\le c\log\frac{n+m}{n-1}.
\]
Set R=exp(2π/√3)=37.6223665453... . Then the first negative order is bounded below by floor(R(n−1)−n)+1 and above by floor(R(n−1)exp(1/[2(n−1)²])−n)+1. In particular it is (R−1)n−R+O(1). This exact exponential phase threshold is not a conjectural relationship to Hardy; it marks a genuine distinction between finite low-order concavity and all-order control.

## 3. Marked OCF Lorentzian classification

Let G be the conflict graph whose vertices are literal odd directed cycles, with edges for intersecting supports (not merged supports: see updated THM-209). Write 
\[
 P_G(t,x)=\sum_{I\text{ independent}}t^{d-|I|}\prod_{a\in I}x_a,\qquad d=\alpha(G).
\]
Then **P_G is Lorentzian iff G is a disjoint union of cliques**. If the graph is such a union, the polynomial factors as ∏_C(t+∑_{a∈C} x_a), a product of nonnegative linear forms and hence Lorentzian; see [Brändén–Huh](https://annals.math.princeton.edu/2020/192-3/p04). Conversely a graph not of that form contains an induced three-vertex path with endpoints A,B disjoint and middle C intersecting both. The support contains α=t^{d-2}x_A x_B and β=t^{d-1}x_C. M-convex symmetric exchange from the A coordinate cannot use C (x_B x_C forbidden), nor t (x_A x_C forbidden on β's side); all others agree. Thus support is not M-convex, violating the necessary condition in Brändén–Huh. This argument applies to any positive coefficient reweighting of the same support.

For an explicit six-vertex tournament take directed triangles 012,345 and 013 (i.e. 0→1→2→0; 3→4→5→3; 0→1→3→0), orient every remaining pair from smaller to larger. The two outer cycles are disjoint, middle intersects both. Restricting all other cycle variables to zero gives t²+t(x_A+x_B+x_C)+x_A x_B. Its Hessian has two positive directions: determinant +1, and x_A−x_B has negative quadratic form; the trace is positive, so exactly two eigenvalues of each sign. Thus the marked failure already occurs on six vertices, and padding with transitive sources extends it to every larger order. For n≤5 d≤1 and all cycles intersect, so no such failure is possible.

The *univariate* polynomial I_G(x) is a different question. When d≤2, its coefficients are (1,v,e) with e the edge count of the complement graph. That complement is triangle-free, so e≤v²/4 (Mantel); hence the quadratic has real roots and nonpositive roots. This proves univariate real-rootedness for all tournaments through n=8 despite the marked obstruction starting at six. A 2100-board deterministic-seeded sample across n=6,...,12 found no failure of univariate Newton inequalities, but cannot establish a universal result. The ordinary log-concavity problem at larger order remains open here. No Chan–Pak implication is asserted.

Archive lenses: the self-concordant residual reflection, HYP-3732 Farey rung, THM-209 literal OCF. The peer's [Gaussian polynomial congruence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c6f964dc7ea1d54b5021baceb95c14b38f326753) likewise shows that a scalar determinant can survive while the marked factorization fails. Here the three named cycles carry an exchange obstruction invisible to the low-degree univariate polynomial. 
