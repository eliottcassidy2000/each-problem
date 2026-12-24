# Exact Haar work endpoint boundary layer and first count-tail correction

2026-12-24, transfer 6102. [Source joint rare-count and work tail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_shallow_wrap_joint_work_cycle_tail_20261210/README.md). Use its optional Haar joint density, which relies on Hecke equidistribution for the fixed-B prime-board limit. All results below are deductions from that density, not an elementary finite-grid error bound.

Let Z=c and T=u be its normalized maximum count and minimum work. The density for c>0 and 0<u<min(1/2,c²/4) is
[
f(c,u)=\frac{4J}{\zeta(2)c\sqrt{1-4u/c²}},\quad
J=\min(1,\theta/(2u))+\min(1,(1-\theta)/(2u))-1,
\quad \theta=(1-\sqrt{1-4u/c²})/2 .
]

## Exact count marginal at c>=sqrt(2)
Set a=1/(2c²), b=(1-sqrt(1-2/c²))/2, so b(1-b)=a. Transform u=c² theta(1-theta), 0<theta<b. The density of c is 4c/zeta(2) times the integral of J in theta. For theta<=a, J=a/(1-theta); for theta>=a, J=a/(theta(1-theta))-1. Hence
[
g(c)=\frac{4c}{\zeta(2)}[-2a\log(1-b)-b²].
]
Indeed the two integrals total a log(b/(a(1-b)))-b+a, which simplifies as claimed. Expansion b=a+a²+2a³+5a⁴+O(a⁵) gives
[
g(c)=\frac1{\zeta(2)}(c^{-3}+\tfrac12c^{-5}+\tfrac5{12}c^{-7}+O(c^{-9})).
]
Thus
[
\Pr(Z\ge t)=\frac1{2\zeta(2)t²}
\left(1+\frac1{4t²}+\frac5{36t⁴}+O(t^{-6})\right).
]
This supplies the first two relative corrections to the source's Pareto tail.

For a fixed interior work cutoff 0<u<1/2, all c>=t eventually satisfy theta(u)<a. Integrating f up to u gives the marginal at c truncated by work, namely (2/(zeta(2)c))[-log(1-theta(u))]. Expanding and integrating c yields
[
\Pr(T\le u\mid Z\ge t)
=2u\left(1+\frac{3u-1}{4t²}+O_u(t^{-4})\right).
]
This is not uniform to u=1/2: the correction has a nonzero limit at the endpoint, where the true CDF must equal one.

## Exact endpoint-layer profile
For every fixed v>=0,
[
\lim_{t\to\infty}t²\Pr(T>1/2-v/t²\mid Z\ge t)
=\begin{cases}
v²(6-4\log(4v)),&0<v\le 1/4,\\
2v-1/8,&v\ge1/4,\\
0,&v=0.
\end{cases}
]
Derivation: use c=ty and u=1/2-s/t², y>=1, 0<=s<=v. The point separating J's two formulas is u_*=1/2-1/(4c²). For fixed y,s the density scaled by t³ tends to (2/zeta(2)) y^-3 min(1,4sy²), including at the boundary by continuity. Indeed below u_* the first J formula gives the interior value; above it J=1/(2u)-1~2s/t², yielding the factor 4sy². Uniform domination by a constant times y^-3 follows from J<=theta/(2u) and sqrt(1-4u/c²) bounded away from zero for all sufficiently large t. Changing variables (dc=t dy, du=ds/t²), dominated convergence and the marginal tail give the limit
[
4\int_1^\infty y^{-3}\int_0^v\min(1,4sy²)\,ds\,dy.
]
Differentiate in v. For v>=1/4 the derivative is 2. Below that value split y at 1/(2sqrt(v)); the derivative is 8v-8v log(4v). Integrating from zero yields the stated function, agreeing at v=1/4 at 3/8. This explicitly resolves the finite-count failure of independence in a shrinking physical work window.

## Numerical orientation (not proof)
At t=20, quadrature of the exact density gives:
|v|limit|scaled probability at t=20|
|---:|---:|---:|
|.025|.00950646|.00950722|
|.1|.09665163|.09670129|
|.25|.375|.37535635|
|.5|.875|.87598137|
|1|1.875|1.87722787|

Three archive lenses: [leading residue stratum](https://github.com/eliottcassidy2000/math/commit/0fd060b2c712eab05f4df60cd1f8bbbc20a0d6ee), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [the corrected source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md). The [peer Paley mark correction](https://github.com/eliottcassidy2000/math/commit/2b495e4ac3e6a5cadaea6284e6f083b64473b09d) and [sparse carousel sharp repair](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445) similarly distinguish the finite boundary from the global limit, though neither implies this distribution. Haar deductions only, no unrestricted Hamilton count extremum.
