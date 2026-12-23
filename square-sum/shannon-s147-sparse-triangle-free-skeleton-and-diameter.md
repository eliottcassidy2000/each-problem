# S147: sparse triangle-free skeleton has exact max degree 4 and a sharp square-root boundary law

Rotation 57/5413. Historical [S147 edge families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/EDGE_FAMILIES.md) and [tripartitions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md). Credit: [Neményi S147 gap-wise theorem](https://github.com/eliottcassidy2000/each-problem/commit/7fef99aa9f458d87a18da4c37c93a96988755f92) already classified every edge lying in an infinite-graph triangle by the largest factorization. We change the observer to height, vertex degree, and physical routing. All claims use ordinary graph edges, not tournament arcs or conjectured Hamilton paths.

## 1. Exact triangle-free edge decomposition and bounded-degree core

Call an edge of the infinite positive square-sum graph permanently triangle-free if it has NO positive distinct common neighbor, even arbitrarily far outside a prefix. Every odd–odd edge is permanently triangle-free: its sum is 0 mod4, its gap is2 mod4, and two squares cannot differ by2 mod4. Let F be the remaining permanently triangle-free edges, those touching at least one even vertex. Then F is a genuinely sparse graph, of MAXIMUM DEGREE EXACTLY FOUR.

For its exact adjacency dictionary, write a<b, d=b−a, k²=a+b.

* k odd (mixed): edge belongs to F iff d²≤2k²−1 or d=2k−1,2k+1.
* k=2h even, a,b even: put D=d/4 (a+b multiple4). Edge belongs to F iff D²≤2h²−1 or D=2h−1,2h+1.

This is precisely the credited gap theorem reexpressed in the total-sum chart: the largest possible common neighbor is ((d−1)/2)^2−a=(d²+1−2k²)/4 in mixed parity, and (D−1)^2−a=D²+1−2h² in even–even. A positive largest neighbor is distinct except at the stated two collisions, which the cited theorem proves cannot be repaired by a smaller factor. This also covers d=1, d=4 without an artificial zero vertex. The inequalities and collision branches are disjoint for all actual positive edges. Call the inequalities near edges, the collision branches exceptional edges.

Let E_t=2t², O_t=2t²−1, t≥1, and V_t=2t²−4, t≥2. The exceptional mixed edges are exactly E_t—O_(t+1), O_t—E_(t+1). The exceptional even–even edges are exactly E_t—V_(t+2) and V_t—E_(t+2) when the labels are positive. These are two literal Pell-square rails with different index spacings, not arbitrary near-diagonal edits.

**Degree proof.** For fixed x, any near mixed incident edge corresponds to an odd root k with (k²−2x)^2≤2k²−1. In the real variable k, the admissible interval is [sqrt(X+1−sqrt(2X)),sqrt(X+1+sqrt(2X))] for X=2x; its width squared is 2(X+1)−2sqrt(X²+1)<2. There is at most one odd integer in it. For a fixed even x, the same calculation with X=x/2 and integer h shows at most two even–even near edges. Thus a generic even vertex has degree≤3 in F; a generic odd vertex ≤1.

The exceptional sets E_t,V_t,O_t are pairwise disjoint: the two even sets cannot intersect since a difference of two squares cannot be2. At E_t, ALL near mixed and near even–even edges to distinct vertices are absent. For k=2t±1, the difference of the two sides of the near squared inequality is 8t²>0; more distant odd k also fail since the real interval contains its center 2t and has width<sqrt2. For h=t±1 the corresponding difference is 2t²>0, while h=t gives a loop, forbidden. The exceptional degree is at most4 and equals4 at every E_t for t≥4 (the two backward endpoints are then positive).

At V_t, exactly one even–even near edge reaches E_t+4 (h=t, D=2). At h=t−1 the excess (D²−2h²+1) equals 2(t−2)²; t=2 gives only the nonpositive other endpoint, and t>2 fails. h=t+1 fails, so no other near even–even root is possible. There are at most two exceptional even–even edges, and a mixed near edge exists precisely for t=2,...,6: k=2t−1 satisfies 8(t²−8t+10)≤0, while k=2t+1 and further odd roots fail. Hence V_t has degree4 exactly at t=3,4,5,6. At O_t there are at most two exceptional mixed edges and at most one near edge, hence degree≤3. We conclude

    degree_F(x)=4 iff x=2t², t≥4, or x∈{14,28,46,68}.

All remaining vertices have degree≤3. Thus the permanently triangle-free graph is the full odd–odd subgraph plus an exact degree-four scaffold. This is NOT the subgraph obtained by removing triangles only detected in a current prefix.

## 2. Exact two-scale density, including the square-root oscillation

Let F(n)=# edges of F with both endpoints≤n. Define R=sqrt(2n), K=floor R, θ=R−K, and x_+=max(x,0). The exact asymptotic is

    F(n) = n/√2 + R Ψ_K(θ) + O(log(2n)),                       (1)

where the two branches are

    Ψ_even(θ) = 7/4 +(1−2θ)/(2√2) − (1/√2−θ/2)_+,
    Ψ_odd(θ)  = 7/4 +(1−2θ)/(2√2) − (1/√2−θ)_+
                                      − (1/√2−(θ+1)/2)_+.

Consequently the complete limit set of (F(n)−n/√2)/sqrt(2n) is exactly

    [9/4−3/(2√2), 5/4+1/(2√2)] = [1.1893398...,1.6035534...].

The oscillatory correction cannot be replaced by a constant. The maximum occurs at odd K and θ=1/√2, the minimum at the even→odd transition. Every θ∈[0,1] is approached on either parity of K: choose integer n nearest (K+θ)²/2 (for the endpoints approach from within). The two continuous charts join at the appropriate endpoints. These are literal square-root spacing effects, not a Gauss-circle theorem.

**Proof.** For fixed k≤K, both vertices in the prefix iff d≤min(k²−2,2n−k²). Away from finitely many bottom k and at most the last two roots, the near cutoff is just the arithmetic inequality from section1. For odd k its number is floor((sqrt(2k²−1)+1)/2); for even k=2h it is floor(sqrt(2h²−1)). Summing the unrestricted near cutoffs yields

    Σ_(k≤K) k/√2 − (1/2)floor(K/2)+O(log K)
      = n/√2 +R[(1−2θ)/(2√2)−1/4]+O(log(2n)).               (2)

Here is an elementary error justification. The fractional parts of √2 j+β have total deviation from 1/2 bounded by O(log K), uniformly in fixed phase β. A convergent p/q of √2 gives a block of q points within 1/q of a translated equally spaced grid; only O(1) points can cross its discontinuity, and the total fractional-part sum changes by O(1). Continued-fraction denominators have bounded successive ratios (√2=[1;2,2,...]); greedy block decomposition uses O(log K) such blocks. This applies to odd k/√2+1/2 and even h√2. Replacing √2s by sqrt(2s²−1) shifts by O(1/s); on a dyadic interval [J,2J] irrational rotation points are separated by ≥c/J since |2v²−u²|≥1, so O(1) points per dyadic block cross an integer. Thus this replacement adds at most O(log K). The odd-root +1/2 cancels the mean fractional part, while the even-root floor retains −1/2 per root, proving (2).

The top clipping 2n−k²=2R(R−k)+O(1) alters only the last odd root if R−k<1/√2+O(1/R), losing R(1/√2−(R−k))_++O(1); for an even root the corresponding loss is R(1/√2−(R−k)/2)_++O(1) when R−k<√2+O(1/R). These produce exactly the three listed clipping terms of Ψ. The finite bottom constraints contribute O(1). Exceptional branches add two choices per eligible root except O(1) bottom and top roots: in either parity the gap is O(k), so clipping can only affect O(1) consecutive root indices. Thus the exceptional count is 2R+O(1). Combining with (2) proves (1).

## 3. A separate uniform physical routing bound

The infinite positive square-sum graph has diameter EXACTLY3. In fact every two distinct positive x,z have an explicit three-edge route with intermediate vertices ≤69(x+z) when x+z≥64, and ≤9216 otherwise. It follows that every prefix G_n has diameter ≤5 for n≥100000. This is a safe eventual uniform bound, not a sharp diameter-four or Hamiltonicity proof.

Put S=x+z. For S≥64 choose b of parity b≡S+1 mod2 in (sqrt S+2,sqrt S+6]; there are two candidates spaced by2, and select one with b²≠2z. Set

    a=(b²−S−1)/2, u=a²−x, v=b²−z.

Then x+u=a², u+v=(a+1)², v+z=b². Here v>x, v≠z by the choice of b, and a>2√S+1.5, a≤6√S+18≤8.25√S. Therefore u>3S+6√S+2 while v≤S+12√S+36, so u>v and both exceed x,z except v potentially below z (which is allowed). Also u≤69S and v≤69S. For smaller S choose b in (sqrt S+4,sqrt S+8] of the same parity, avoiding the same collision. Then a>4√S+7.5, u>15S+60√S+56 and v≤S+16√S+64, giving distinct positive vertices and u,v≤9216. The pair (2,4) has no edge or common neighbor, proving infinite diameter3.

To fit a large prefix, take each endpoint by one actual square edge to a residual ≤2√n+1: use its next strictly larger square minus the vertex. If the vertex is2, use7 instead to avoid the loop; at all others this is a distinct positive neighbor in the large prefix. Two residuals sum to at most4√n+2. Their three-edge route stays within max(69(4√n+2),9216)≤n at n≥100000. Concatenate (coincident residuals shorten immediately). This construction keeps every physical vertex and controls overshoot, rather than extrapolating connectivity from G14.

## 4. Audits and joins

8,711 literal edges through n1000 tested by enumerating ALL possible same-parity factor pairs of their gap, comparing permanently triangle-free classification. Of these 2,939 are permanently free, including 754 sparse F edges. Exact integer height summations through n10^7; at n10^7 F=7,077,179 and normalized correction 1.366503 vs predicted1.368289. Full literal rail enumeration through 10^6 confirms max degree4 (708 vertices, exactly the stated family). Explicit routing checked all 159,600 distinct ordered pairs≤400. Exploratory ordinary BFS at n18,30,50,77,100,150,200,300,500,1000,1500,2000,3000 gives observed diameters13,8,5,5,5,5,5,5,4,4,4,4,4 (not a monotone or eventual claim). Universal results above use proofs, not the checks.

Three archive routes: [S140 inverse 3-adic fibre growth](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/shannon-s140-uniform-3-adic-predecessor-growth-certificate.md) distinguishes height of a physical path from finite modular reach; our three-edge certificate explicitly budgets overshoot. [S141 excess-two divisor arity](https://github.com/eliottcassidy2000/each-problem/blob/main/aliquot/shannon-s141-excess-two-divisor-arity-144.md) turns a divisor equation into finite monotone root tests; the permanent triangle cut uses the maximal legal divisor factor and two exceptional ownership collisions. [S143 cyclic Smith 3+1 comparison](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/shannon-s143-cyclic-adjacency-three-plus-one-smith.md) retains the extra mark needed for recovery; near-diagonal gap alone misses two exceptional rails, and the square-root boundary requires the parity of K. Peer Neményi's S147 exact gap theorem is credited as the arithmetic foundation; Hardy S254's named endpoint cutoff inspires using two parity charts instead of one smooth density approximation. No finite-prefix Hamiltonicity, Gauss circle, or Collatz proof follows.
