# Pentagon collapse, Banach, hyperbolic heptagon and actual Collatz: exact completion dictionary

Prompt: connect the four-congruent closed-set pentagon animation to Banach contractions, hyperbolic heptagons, and Collatz trees. The video displays 13 zero-width strokes joining 11 groups, then 2,300 elementary triangle collapses, followed by contraction of a tree to a point ([official clip](https://platform.twitter.com/embed/Tweet.html?id=2138395666435190946)). Its new coordinates still require an exact certificate. We isolate the actual metric construction rather than calling all topological contractions Banach contractions.

## 1. Elementary collapse has a sharp metric cost, not a Banach factor

Consider a nondegenerate Euclidean or hyperbolic geodesic triangle ABC, with the free edge BC collapsed so the retained set is V=AB∪AC. Let theta∈(0,pi) be the angle at A. Among all retractions of the triangle onto V, the optimal Lipschitz constant relative to the ambient distance is

    K(theta)=1/sin(theta/2)>1.

In particular no such retraction is even nonexpansive. For the lower bound, select P on AB and Q on AC at equal arclength r from A. A retraction fixes both, and the image of their chord must traverse the V path of length at least 2r. Its Lipschitz constant is therefore at least 2r/dist(P,Q), exactly csc(theta/2) in the Euclidean case, with that ratio approached as r→0 in the hyperbolic case.

For the upper bound let s be the signed arclength coordinate on the boundary V path, increasing from B through A to C. For P,Q at radii r,u on different rays, |s(P)-s(Q)|=r+u, while the Euclidean chord squared is (r-u)^2+4ru sin²(theta/2)≥sin²(theta/2)(r+u)^2. Hyperbolic chord distance is at least the corresponding Euclidean one, for example by the polar metric dr²+sinh²(r)dphi²≥dr²+r²dphi². Hence s is K-Lipschitz. Extend s to the triangle by the elementary scalar Lipschitz extension s*(x)=inf_(y in V)(s(y)+K d(x,y)), clamp to the coordinate interval, and compose with the unit-speed V path. This gives a K-Lipschitz retraction. The image bound remains true with the intrinsic path metric on V. This cost is independent of the lengths of the retained sides.

For a regular {7,3} hyperbolic heptagon each vertex angle is 2pi/3; any triangle corner of that same angle has retraction cost 2/sqrt(3), not a contraction factor. The heptagon area is pi/3 by angle deficit. Do not infer a triangulation's individual angles from the heptagon's exterior data.

If a finite polygonal complex genuinely collapses by elementary free-edge triangles to a tree, extend each retraction by the identity on other cells. In the intrinsic length metric the global Lipschitz factor is at most the product of these local K's, by piecing images of paths across the cells. Thus a collapse certificate can cost expansion. It fixes the surviving tree, so it cannot be a Banach contraction on the full tile.

## 2. The last tree stage is a genuine Banach contraction

On a rooted intrinsic metric tree (an R-tree with unique geodesics), let C_lambda(x) be the point at depth lambda*d(o,x) on [o,x], 0<lambda<1. For x,y let a,b be their depths and c the depth of their common branch point. Then

    d(C_lambda x,C_lambda y)
      = lambda(a+b)-2 min(lambda*a,lambda*b,c)
      <= lambda*(a+b-2c)=lambda*d(x,y).

The inequality follows because c<=min(a,b), hence lambda*c<=min(lambda*a,lambda*b,c). This is a true contraction; the fixed point is the root. On a finite tree its completeness is immediate. On any finite complex furnished with an actual collapse list, composing the retraction R to the tree with C_lambda, choosing lambda smaller than the reciprocal of the expansion budget from section 1, creates a true strict contraction on that complex in its intrinsic length metric. This is conditional on the geometric certificate and constructs a NEW map; it says nothing about whether a pre-existing map such as Collatz contracts. Merely knowing contractibility only gives a homotopy, not a metric estimate for a prescribed map (a constant map would be equally uninformative).

## 3. Collatz completion theorem: the missing endpoint is exactly the issue

Use the shortcut map F(n)=n/2 for even n, (3n+1)/2 for odd n>1, F(1)=1 (absorb the known 1↔2 cycle). The undirected graph has at most three incident neighbors at each vertex: the forward parent, inverse 2n, and inverse (2n-1)/3 exactly when n≡2 mod3 (exclude the removed edge 1→2). It is not a full ternary branching tree. Every weak component has coalescing forward tails, because the relation of having intersecting forward orbits is transitive and includes every adjacent pair.

Fix q∈(0,1).

* In the root basin with finite hitting time h(n), remove the root self-loop and put length q^(-h(n)) on each edge n→F(n). The graph is a rooted tree, and F maps each non-root edge forward to a segment of q times its length or to a point. The intrinsic path metric is q-contracting because the image of any finite connecting path has length at most q times its original length. Minimum edge length is at least 1, so every Cauchy sequence is eventually constant. Thus the basin is complete.
* In a component without a directed cycle choose v0. Define integer h(n)=i-j whenever F^i(n)=F^j(v0). This is independent of the witness i,j: a mismatch after further iteration would give a repeated forward vertex and a directed cycle. Then h(Fn)=h(n)-1. The underlying graph is a tree: any undirected finite cycle would use all outgoing edges of its vertices inside the cycle and hence yield a directed cycle. Use the same lengths q^(-h(n)). Once again the map is a strict q-contraction. But now every orbit is Cauchy, with distance from its n-th vertex to the missing end equal to q^(-h(n))/(1-q). Every distinct-vertex Cauchy sequence has h→-infinity: if h≥K, its distance to any other vertex is at least q^-K from the incident edge length bound. Since forward tails coalesce, all sequences with h→-infinity converge to the same added end, by comparing distances along their paths to a common future vertex. The completion adds exactly ONE point omega, and F extends with F(omega)=omega. Banach is valid there; the fixed point is not a positive integer.
* A component containing a genuine nontrivial directed cycle cannot admit any strict contracting metric for F (apply the inequality around the period).

Therefore the statement "there is a complete strict contracting metric for absorbed F on N in which 1 is isolated" is EXACTLY equivalent to ordinary Collatz convergence. Forward implication is Banach (or apply d(F^k(n),1)≤q^k d(n,1) and isolation). Reverse implication is the explicit rooted metric. The incomplete metric on a divergent component is the concrete flaw in arguments that deduce reaching 1 from merely contracting paths. A successor map n→n+1 with edges q^n is a particularly clear negative control: its completion has a fixed end, not a fixed natural number. Our archive's [refutation of a purported fixed-point proof](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d) already warned against discarding this issue.

## 4. Hyperbolic heptagon and discrete-to-continuous correspondence

The primal graph of a regular {7,3} hyperbolic tiling is trivalent; its graph-theoretic universal cover is the infinite 3-regular tree (the heptagon loops are not present upstairs). Every acyclic Collatz component of degree≤3 embeds in that tree by extending neighbors recursively from a chosen vertex. For a rootless component its common direction of forward ends can be sent to a chosen infinite end of the 3-regular tree. The height h is precisely its integer horospherical height, i.e. the Busemann index normalized at v0; h decreases one per forward edge. This is a graph isomorphism onto a subtree with the marked orientation, and the q-edge lengths supply the convergent cusp distance. It does not map distinct integer components to one common root, or imply the projected heptagonal graph preserves their local separation. In a root basin the same construction instead points toward an actual root vertex. This is the exact distinction between a geometric ideal boundary and a physical integer fixed point.

[Prior Moore cover/fold theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2bb320cc4d56218bc8f8fd10a037865151b3036) models d→3d+1 as a triple cover of the boundary C_(2d+1), and d→d/2 as a reflection fold and closure. Its live inverse collars use j mod(7*3^h) and have two live classes and one dead class at each ternary refinement. The address tree is not the literal binary-preimage tree proved above. Their common structure can be retained via the marked cursor address, but neither cyclic covering nor radial contraction of a symbolic address supplies the missing physical endpoint.

## 5. A rigorous obstruction to a naive arithmetic Banach metric

Suppose d is any metric on positive integers with d(Fx,Fy)≤q d(x,y) and d(n,1) comparable above and below to a positive nondecreasing function f(n), uniformly for n≥2:
    c f(n) ≤ d(n,1) ≤ C f(n)
with constants c,C>0. This is impossible. For every k choose n=2^(k+1)-1. For indices j=0,...,k-1 the shortcuts are odd and the formula is F^j(n)=(3/2)^j(n+1)-1, so F^k(n)>n. Then c f(n)≤d(F^k(n),1)≤q^k C f(n), contradiction for arbitrarily large k. The result excludes not just Euclidean distance but *every* uniformly quasi-monotone integer-height radial metric, including comparable polynomial and logarithmic gauges. It is the exact long-rise obstruction to a one-step contraction. The rooted witness metric from section 3 must be highly nonmonotone in ordinary integer height. A variable-length or first-return contraction on a complete actual state space remains a possible route, but one must bound every actual starting point's return obligation, not only the symbolic density of contracting words.

## 6. Finite replay and older work

For the absorbed shortcut map on starts 1..2000, the exact maximum hitting time is 115; 3,191 distinct intermediate vertices occur. At q=1/2 distances are integers and the length of each non-root edge is 2^h. Two vertices' distance is obtained by raising the higher-depth vertex to its parent repeatedly, accumulating length, until they meet. 20,000 deterministic sampled pairs verify 2*d(Fa,Fb)<=d(a,b), with 737 equalities and 19,263 strict. This validates a finite existing root basin, not a uniform termination algorithm. Pseudocode: compute h by caching complete actual paths to 1 for n=1..2000; then for pair a,b, while a!=b choose vertex of larger h (either on a tie), add 2^h and replace by F. Compare distances before and after F.

Three historical lenses:
- [Banach fixed-point audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d): successor and signed-cycle controls distinguish completeness from mere local contraction.
- [Collatz ghost/ternary tournament tree](https://github.com/eliottcassidy2000/math/commit/94881c20c543661fe11fd318bea168dabf4a1a25): branches 3r−1,3r,3r+1 are an exact arithmetic address tree but not the three neighbors of the shortcut graph.
- [Collatz tree/order geometry](https://github.com/eliottcassidy2000/math/commit/ed0b3340dbadafe6e860e868662b31900b96d348): the physical parent structure admits differing tournament linear extensions, a warning that a tree isomorphism does not determine other observables.

The [pentagon common-point and golden motion subgroup proof](https://github.com/eliottcassidy2000/each-problem/commit/1dfe4335395f93c030c6445e66c2b4e220066801) exhibits dense geometric translation closure but inverse-linear finite word clearance. Analogously, completing a Collatz component adds its ideal end; the finite integer orbit must not be confused with that added point. The new [named tetrahedral contact law](https://github.com/eliottcassidy2000/proven-conjectures/commit/ea0e3ba7394a03f8c83e84ff0bf7ada5a18752f3) is a complementary local-to-global homology certificate for the four closed sets. None of this proves Collatz, eliminates nontrivial cycles, or verifies the new animation geometry. The next sharp task is an arithmetic estimate that forces the physical Collatz metric completion point to belong to N (or a verified finite-return contraction on actual positive starts).
