# Gaussian box probability: one exact inflection and finite variance-allocation classification

Pure probability and convex geometry from the distinction between individual variance caps and total variance in [crypto-notes tour.md L81–150](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L81-L150). No protocol, security conclusion, key-recovery analysis, or implementation is asserted.

Let X_i be independent centered real Gaussian variables with variances v_i>0 and choose a fixed symmetric interval [-a,a]. Its joint box probability is

    P(v)=product_i erf(a/sqrt(2 v_i)).

Suppose each v_i lies in a common closed interval [l,u] with 0<l<=u and sum v_i=V. We study the exact structure of a maximizer and minimizer. The logarithmic one-coordinate objective f(v)=log erf(t), t=a/sqrt(2v), is not globally concave, so Jensen's inequality alone is not a global allocation proof.

Put g(t)=(2/sqrt(pi)) exp(-t²)/erf(t). Then g'=-2tg-g² and

    f'(v)=-t³g(t)/a²,
    sign f''(v)=sign(3 - h(t)),   h(t)=2t²+t g(t).

The key is that h is strictly increasing. Indeed erf(t)=(2/sqrt(pi)) integral_0^t exp(-s²)ds >=(2/sqrt(pi)) t exp(-t²), hence 0<tg<=1. Differentiating yields

    h'(t)=4t-g(t)(h(t)-1) >=4t-2t²g(t) >=2t>0.

The limits are h(0+)=1, h(infinity)=infinity. Thus the equation h(t*)=3 has one solution; 1<t*<sqrt(3/2) by 0<tg<1. The exact inflection variance is v*=a²/(2t*²), in (a²/3,a²/2). Numerically t*=1.1420888..., v*/a²=0.3833277... (only descriptive). The logarithm is strictly concave on (0,v*) and strictly convex on (v*,infinity). Its first derivative decreases then increases, so any horizontal derivative line has at most two preimages.

## Global optimizer reduction

At a constrained local maximum, any two interior coordinates must have equal f' (vary them in opposite directions). Hence all interior coordinates on the concave branch are equal and all on the convex branch are equal. There can be at most one interior coordinate strictly on the convex branch: varying two such coordinates in opposite directions gives strictly positive second derivative, impossible at a local maximum. If a coordinate equals the inflection, the minimum derivative occurs only there, so all interior coordinates equal it. At a local minimum the converse holds: at most one strict concave interior coordinate, and the other interior coordinates are one common convex-branch value.

It follows that all global maxima are among a closed finite family of one-dimensional allocation searches: enumerate numbers of coordinates at l and u; enumerate the optional single large interior coordinate; all remaining interior coordinates are equal and their common value is forced by the sum constraint. If the optional coordinate is absent the candidate is unique for that pair of endpoint multiplicities. At a minimum exchange "large" and "small". Each one-dimensional search can enforce its branch intervals including boundary cases. This is an exact reduction for all V and cap sizes, not an asymptotic statement. For distinct interval half-widths, each f_i still has the same scaled threshold, and no maximizer can have two coordinates strictly above their own thresholds, even though equal concave variances need not hold.

As special cases, if u<=v*, the maximum is exactly at the equal allocation (strict concavity); if l>=v*, the maximum is achieved at a vertex of the capped simplex (all but possibly one coordinates at endpoints). The opposite extrema follow analogous convex/concave facts. Between these regimes it is not legitimate to replace the objective by just total variance, nor to assume all variances are necessarily equal.

Three prior themes are the Gaussian mixed-moment radius, the antithetic Gram support, and fixed-window geometric projection. This is a separate scalar-inflection proof and does not assume multivariate independence after conditioning on any event. No cryptographic consequence is claimed.

Next tour.md L151.
