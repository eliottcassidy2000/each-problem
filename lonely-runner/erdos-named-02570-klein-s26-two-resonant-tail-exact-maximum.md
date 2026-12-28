# Two resonant tails on the dense AP: exact maximum and unique uniform minimizer

Transfer 2570, Klein 2026-06-29 S26 [archived hexagonal-line proposal](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4). Write M(S)=max_t min_{s∈S} ||st||. For every integer q≥3 and 1≤k<l, put S=[1,q−1]∪{qk,ql}. The following is an exact formula without an upper bound on either tail.

* If k=1, write W=ql and Q=q+1. Then M=1/Q if Q∤W, and M=W/[Q(W+1)] otherwise.
* If k≥2 let D=qk+1, θ0=k/D, and r=l mod D. If min(r,D−r)≥k then M=θ0.
* Otherwise let j be the nearest integer to l/D. Then M=(l−j)/(ql+1).

Consequently for k≥2 the unique minimum over l at fixed k occurs at l=(q−1)k+2; its value is ((q−1)k+1)/(q((q−1)k+2)+1). The unique minimum over k≥2 is (k,l)=(2,2q), with (2q−1)/(2q²+1)>1/(q+1). Across the entire two-tail family including k=1 the unique minimum is (k,l)=(1,q+1), with M=q/[q(q+1)+1]>1/(q+2), as required by Lonely Runner with q+1 distinct speeds. This is an all-height subclass result, not unrestricted LRC nor a proof of hexagonal optimality.

## Exact Farey localization and the slowest wall

The q-point packing gives g(t)=min_{1≤s≤q−1}||st||≤1/q. For consecutive a/b<c/d of Farey order q−1, g(t)=min(bt−a,c−dt). To justify the lower bound, every rational p/s (s≤q−1) lies outside the open Farey gap. A distinct left rational p/s<a/b has st−p≥1/b, while the smaller adjacent tent term is ≤1/(b+d)<1/b; a multiple of a/b gives at least bt−a. The right case is symmetric. The tent maximum is 1/(b+d), attained at the mediant. Since b+d≥q, a height strictly above 1/(q+1) forces b+d=q, hence a reduced denominator-q cusp a'/q and one adjacent tent side.

With all added speeds divisible by q, write u=q|t−a'/q|. Their distances are exactly ||ku||,||lu||, independent of the unit a'. The core value is ≤(1−u)/q, since its falling slope is at least one. Conversely this upper envelope is achieved at t=(1−u)/q for 0≤u≤1: all products s t lie between t and 1−t. Thus for every θ>1/(q+1) the exact feasibility test is simply
    0≤u≤1−q θ,  ||k u||≥θ, ||l u||≥θ.
This applies verbatim to ANY number of q-multiple added speeds. Below that threshold it would be incorrect to discard the other Farey denominators.

For one added W, if q∤W any unit q-grid point gives M=1/q. If q|W, the same localization implies M≤W/[q(W+1)] above 1/(q+1): ||W t||≤W|t−a'/q|. The upper envelope is attained at t=W/[q(W+1)], since Wt=W/q−t. W≥q, so this is ≥1/(q+1); if equality holds the localization alone still excludes every strictly higher point. This proves the archived one-killer result with no height cutoff (including q=n−1, W=n(n−1), M=n/Φ6(n)); when k=1 our set is [1,q]∪{W}, proving the first formula.

## Two-tail exact escape, with no left/right ambiguity

For k≥2 the single-tail bound is θ0=k/D>1/(q+1), attained at u0=1/D. If the second tail is safe there, done. If not, its bad interval is centered at j/l with j≥1 and |l−jD|≤k−1. At any candidate θ≤θ0, the first required inequality implies u≥θ/k; its upper envelope gives u≤1−qθ. To escape the second tail's named bad interval one must have either u≤(j−θ)/l or u≥(j+θ)/l. Consequently θ≤max(θL,θR), where
    θL=jk/(k+l),       θR=(l−j)/(ql+1).
Both are <θ0 by strict unsafety at u0. The left escape never wins for integral l: writing r'=l−jD (signed), the numerator of θL−θR over the common positive denominator is −l r'+k(2j−l)≤−l+2jk<0, since r'≥−k+1 and l≥j(qk+1)−k+1>2jk. Thus θR is the sole upper bound to attain.

Set uR=(qj+1)/(ql+1)=1−qθR; l uR=j+θR. Because θR<θ0 we have kuR≥θR. Also kuR≤1−θR, equivalently (qk−1)j+k−1≤(q−1)l: using the lower bound on l, the right minus left is ≥q[j((q−2)k+1)−(k−1)]>0. Thus this is literally the first safe interval of the smaller clock, and both tails achieve the bound at t=(1−uR)/q=θR. Finally θR>1/(q+1) because l−(q+1)j−1≥jq(k−1)−k>0. This independently validates the localized upper bound; no assumption that the global optimum lies in a chosen Farey cusp.

## Sharp minimization
In a bad window j, θR strictly increases with l; the first integer l is jD−k+1. Those first values strictly increase with j (differentiate the fractional-linear expression; its numerator of derivative is D−1+q(k−1)>0). Hence the unique worst l is D−k+1; this value is strictly below θ0. It strictly increases with k, yielding the asserted k≥2 minimum. When k=1 the single-tail formula with Q=q+1 gives its unique minimum at l=q+1 (coprimality q,q+1), strictly below 1/(q+1). There are no other lower boards in the family.

## Independent finite replay
On q=3..10, k=1..9, l=k+1..25, exactly 1,440 boards were checked by direct integer evaluation at every t=a/d, 0≤a≤d/2, d among 2s, s+s', |s−s'| for every speed pair. These include every possible maximum: the piecewise-linear lower envelope can maximize only at a tent vertex or intersection of oppositely sloped pieces. All matched. Of k≥2 boards, 1,082 retained θ0 and 166 required the right escape, none the left. The all-height proof does not use this finite bank.

Three historical lenses: [S26 hexagonal line](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4) gives the single-resonance case; [S59's empty AP slot](https://github.com/eliottcassidy2000/math/commit/c8e1dda3061360ad75b2c04333131e8b8377452a) keeps the unit-speed contact rather than exploiting an unmarked covering; [S127's contested backbone slot](https://github.com/eliottcassidy2000/math/commit/ecbc8090710c42c8683eb910a148d78dd9bc1711) asks precisely how multiple killers move a bound. The peer [exact AP cusp mass](https://github.com/eliottcassidy2000/each-problem/commit/cd9be57f8aaacdbd78e6135701a3ff2aedbf933f) retains each marked wall; this theorem optimizes a physical point over the same walls, not their total measure. For nonmultiples of q the phase shifts depend on a' and no single slowest-wall reduction follows.
