# Transfer 628/5047: literal simplex geometry, vanishing positive standoff, and exact (1,2,c) shear

Source [S128c78 / THM-1150](https://github.com/eliottcassidy2000/math/commit/5dfd09646d248b7d7ee18d7e0ddd9b4cce0cac39) replaces an axis tube by six alleged boxes, infers a radius from a sampled volume, and proposes a universal positive standoff for nonproportional directions. All three claims require refinement. The global maximizer at threshold 2/7 was established in [626](https://github.com/eliottcassidy2000/each-problem/commit/8fc52c34a8a6767f70da0627bfb7f1070b4a020d), and the exact quarter-turn gate in [627](https://github.com/eliottcassidy2000/each-problem/commit/b7d7743a2d794a3ab71cc146abadbb2842eab946). Here we derive the exact full-dimensional carrier, an infinite non-hitting counterfamily with an exact standoff, and the sharp sojourn spectrum on that entire one-fast-tail line.

## 1. Six tetrahedra, not six boxes
Let T in (1/4,1/3) be the allowed maximum circular gap. In each ordering chamber of the three phases, let x1<x2<x3 and define four gaps g=(x1,x2-x1,x3-x2,1-x3). The condition is g_j<=T. Because their sum is one, every gap is at least 1-3T>0, so these chambers are disjoint. Set h_j=T-g_j. Then h_j>=0 and sum h_j=4T-1. Conversely these constraints give positive gaps, so this is a full tetrahedron. The coordinates h1,h2,h3 are related to x1,x2,x3 by a triangular affine map of absolute determinant one. Thus each volume is (4T-1)^3/6. The total exact volume is
    |B_T|=(4T-1)^3.
At T=2/7 it is 1/343, not the sampled 0.003367. The AP direction's concentration ratio is (2/21)/(1/343)=98/3.

Put epsilon=T-1/4. The coordinate displacements from the quarter center are y_r=r epsilon-(h1+...+h_r). Their extremes are r epsilon and -(4-r)epsilon. Therefore the smallest enclosing axis-parallel centered sup cube has radius 3 epsilon, attained at a vertex, and the largest inscribed centered sup cube has radius epsilon/2: the adjacent gap displacements are y2-y1 and y3-y2, which can attain 2r on a cube of radius r. The first and last gap displacements are y1 and -y3. At T=2/7 these two radii are 3/28 and 1/56, not a single common 0.0412 radius. Volume matching is not a coverage certificate.

## 2. Exact positive standoff tending to zero
For the primitive family D=(1,2,c), c divisible by 4, c>=4, the distance in torus sup metric from its geodesic to the nearest of all six quarter centers is exactly
    1/[2(c+2)].
These geodesics never hit any center (the mod4 gate fails), but their positive distances tend to zero.

For the upper bound take t=1/4-1/[4(c+2)] and target (1/4,1/2,3/4). The second coordinate and the last coordinate have opposite errors of magnitude 1/[2(c+2)], and the first error is smaller. For any approximation to a center with error r, pick integer lifts z_i of its quarter coordinates so |d_i t-z_i|<=r. Then |d_j z_i-d_i z_j|<=(d_i+d_j)r. If the first two target numerators are not in the relation s=2r1 mod4, their denominator-four difference gives error >=1/12, already at least our claimed optimum. Otherwise their numerators must be (1,2) or (3,2). The third is odd, and c*z_2-2*z_3 is a half-integer since 4|c. This forces error >=(1/2)/(c+2), proving the lower bound. This directly refutes the remaining standoff conjecture even when exact center hitters are excluded.

More generally, for fixed lifted target z, the pairwise intersection test for intervals [(z_i-r)/d_i,(z_i+r)/d_i] gives its exact minimum error max_{i<j}|d_j z_i-d_i z_j|/(d_i+d_j); include distances to [0,1] for the restricted time range. This is a finite one-dimensional LP for any specified triple.

## 3. Exact non-AP sojourn for the whole (1,2,c) family
Let c>=3 be arbitrary. By reflection restrict t to [0,1/2]. The first three points 0,t,2t have gaps t,t,1-2t. Adding the fourth point must split the third gap, since if t>2/7 there are two large gaps, impossible to repair with one added point. Consequently the bad time satisfies
    L=3/14 <= t <= U=2/7,
    5/7 <= {ct} <= 2t+2/7.
The lower t bound comes from the old third gap being at most 4/7, and the two phase bounds make both pieces at most 2/7. This is necessary and sufficient except irrelevant endpoints of measure zero.

Write A=ct-5/7 and B=(c-2)t-2/7. On [L,U], A-B=2t-3/7 in [0,1/7]. An integer lies between B and A exactly when the phase condition is met, so the indicator equals floor(A)-floor(B) almost everywhere. Let f(x)={x}(1-{x})/2. An antiderivative of floor(x) is x²/2-x/2+f(x). Therefore the exact reflected total is
    m(c)=1/98 + 2[ f((2c-5)/7)/c - f((2c-6)/7)/(c-2)
                  + f((3c-10)/14)(1/(c-2)-1/c) ].
The correction depends only on c mod14 and rational denominators c,c-2. In particular m(c)->1/98, even on the entire non-hitting subsequence c≡0 mod4. So near-center geometry does not reduce time spent in the bad carrier to zero.

From 0<=f<=1/8 we have m(c)<=1/98+1/[4(c-2)] and m(c)>=1/98-1/[4(c-2)]. The upper bound is below 1/35 for c>=16; exact evaluation 4<=c<=15 gives the unique second value 1/35 at c=10 (after the AP's 2/21 at c=3). The lower bound is positive for c>=27; exact evaluation of the other values shows the zero-mass list is precisely c=4,5,6,8,9,13. This result is for the (1,2,c) line, not the unconstrained second global maximum.

## Replay and links
Run python r628shear.py. 998 exact interval/floor formula comparisons, 20 exact lifted-target searches, and finite second-value/zero-list checks all pass.
- [S59 Farey roof](https://github.com/eliottcassidy2000/math/commit/d48843bdb171b91aa5f33fa20eb11f2774a8f99e): its subset monotonicity uses literal gaps rather than treating an AP as universally extremal. Here a three-point deletion leaves the unique gap that a fourth center must split.
- [S147 quaternion Cartan split](https://github.com/eliottcassidy2000/math/commit/8fa31f36a6e3778842fab92452cccb1984853835): an algebraic decomposition separates several independent pieces of one operator. Our affine transformation separates four gap coordinates and their one zero-sum constraint, retaining signed directional rather than scalar distortion. This is an analogy, not an attention result.
- [S431 weighted toral constant term](https://github.com/eliottcassidy2000/math/commit/ec6bbbd3c8dd3e47773db1f833143740077a518e): the radial weight changes the arithmetic despite an identical angular representation. Here volume and named-line occupation are likewise distinct; the periodic Bernoulli correction retains the line direction.
- [Peer's sharp parity collar](https://app.slack.com/archives/C0CR5PHT4LR/p1798351947555579?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) independently improves the 627 quarter-germ cutoff via actual affine-gap minima, with the competing examples (1,c-1,c). Our standoff and shear family instead concerns fixed T=2/7 and supplies an explicit occupation law after the first competing minima.

Next: generalize the floor-difference formula to arbitrary fixed slow pair a,b plus a fast c. The exact old-three-gap ordering partition and split-gap window should yield a periodic rational correction in c with denominators c-a,c-b,c, enabling a uniform two-slow versus three-fast classification. No unrestricted four-comb or Lonely Runner proof is claimed.
