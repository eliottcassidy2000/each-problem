# Transfer 1745 (S542): quantitative regular-wall rigidity of the trienerment

Source [THM-389/S542](https://github.com/eliottcassidy2000/math/commit/3c9216fb3aff38524f823d0550de1a03e15e4a30) distinguished strict near-ties from weak ties and proved global strict tie-freeness exactly at regular n-gons. We extend this to a quantitative metric, exact finite-cutoff tie graph, and arithmetic count of regular wall times for each primitive clock.

## 1. Geometry: the deficit controls the nearest regular polygon

Let n ordered circular points have consecutive gaps g_0,…,g_(n−1)≥0, summing to1, and write h=1/n. Define the **total adjacent deficit**

`D=Σ (h−g_i)_+=Σ (g_i−h)_+.`

Choose a lifted ordered list x_0,...,x_(n−1) with x_n=x_0+1. Let s_0=0, s_j=Σ_{i<j}(g_i−h). Then x_j=x_0+jh+s_j. The exact minimum of max_j |x_j−(a+jh)| over rotations a of the lifted regular polygon equals

`R=(max_j s_j−min_j s_j)/2 ≤ D/2.`

Indeed subtracting a constant centers the smallest containing interval of the s_j; any difference of two partial sums along the cyclic list has magnitude ≤D (positive and negative budgets each D). This is an ordered/bijective correspondence in lifts; for the version fixing the observer x_0=0 no rotation is needed and every coordinate deviation |s_j|≤D. D=0 is precisely the source's regular wall.

Every clockwise interval of k consecutive gaps has length at least k/n−D. If a strict tie joins two points, some circular route between them has length <h, hence its number k of gaps satisfies k<1+nD. Consequently, as a graph on the cyclicly named vertices, strict ties are contained in the power of the cycle of radius ceil(nD). For D=0 no strict tie. In particular if 0<D<h, points are distinct and **every strict tie is between cyclic neighbors**. This yields a clean threshold: to produce a non-neighbor near-tie requires D>h (not just D>0); more generally a route of k≥2 gaps needs D>(k−1)h. This inequality is sharp as an infimum for a marked route with k<n: choose those k gaps with sum just below h and distribute the equal surplus on the remaining gaps. For weak ties replace strictness by k≤1+nD.

Within 0<D<h, the strict tie graph can be any nonempty proper subset of the cycle edges: choose exactly those gaps below h by equal small deficits, distribute the same total surplus over the remaining gaps. It cannot be the whole cycle because the gaps sum to1. Thus a small deficit controls the *support topology* of the ternary tie relation, not merely the number of ties.

## 2. Regular wall count for a primitive arithmetic clock

Let observer speed 0 and distinct integer moving speeds v_1,…,v_(n−1)>0 with gcd of the moving speeds 1. If the positions form a regular n-gon, with observer at0, then n v_i t are all integers. Bézout gives nt∈Z, so t=a/n. Since the positions fill every residue class of the n-grid, gcd(a,n)=1 and the v_i mod n are exactly the distinct nonzero residues. Conversely if the speeds form the complete nonzero residue deck, every t=a/n with gcd(a,n)=1 gives the regular polygon. Hence the number of globally strict-tie-free times modulo1 is exactly φ(n) for a complete nonzero residue deck, and zero otherwise. This generalizes initial segments: the global regular wall characterizes the residue deck, **not** the actual speeds being the initial segment.

Moreover every such t is isolated as a closed observer-safe time locally. Immediately to the right, the runner at residue n−1 moves inside the left danger sector; to the left, the runner at residue1 moves inside right danger. This is the same two-sided first-hit mechanism as [S541’s exact wall-symbol recovery](https://github.com/eliottcassidy2000/each-problem/commit/d7fcdfe9e2d00f165695743a065027bd3b324256).

## 3. A quantitative arithmetic rigidity cutoff even without a regular wall

Choose integer coefficients b_i satisfying Σ b_i v_i=1 and let B=Σ|b_i|, V=max v_i. At any time t with adjacent deficit D, assign each moving runner its actual sorted rank r_i in the cyclic list anchored at observer. The geometry above gives

`dist(v_i t, r_i/n mod1)≤D;quad ||n v_i t||≤nD.`

The nearest-integer triangle inequality and Bézout imply ||n t||≤nBD, so there is a grid time a/n within circle distance BD of t. Hence

`dist(v_i a/n, r_i/n mod1) ≤ (VB+1)D.`

If D<1/[n(VB+1)], two distinct n-grid points cannot be that close, so every v_i a/n is exactly the corresponding regular position. Thus an actual regular-wall time exists. In particular if the residue deck is incomplete,

`D(t) ≥ 1/[n(VB+1)]quad for all t.`

This is a certified gap in global packing deficit, not a positive lower bound for the observer's loneliness. A small D can still have a near-tie at the observer.

When a regular wall t* exists, sort the actual speeds in its circular residue order w_0=0,w_1,…,w_(n−1),w_n=0. For sufficiently small δ, the order does not change and the gaps are exactly h+(w_(j+1)−w_j)δ, including the final wrap gap. Thus

`D(t*+δ) = (|δ|/2) Σ_{j=0}^{n−1}|w_(j+1)−w_j|.`

This holds for both signs, since the signed differences sum to zero. The slope is at least V (a cyclic path through speed zero and maximum V has total variation≥2V); equality occurs when the speed sequence rises to V and then falls, with no additional backtracking. This is a marked slope register, analogous to the [tight observer derivative measure](https://github.com/eliottcassidy2000/each-problem/commit/9bbf2b14592b10879ab41029f637cec25e52bc97), but it reads every gap jointly instead of just the two clasp gaps. A finite neighborhood is certified by requiring |δ|<h/(2V), which preserves all ordered gaps and the residue-order lift.

Three archive lenses: [strict vs weak trienerment](https://github.com/eliottcassidy2000/math/commit/3c9216fb3aff38524f823d0550de1a03e15e4a30), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is paper mathematics extending the checked observer equivalence; no new Lean certification is asserted. The metric detects the regular-wall slice exactly, but the unrestricted LRC conjecture only needs the observer free of strict ties and stays open.
