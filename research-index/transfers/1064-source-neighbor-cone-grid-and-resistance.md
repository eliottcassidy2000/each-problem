# Transfer 1064 — source-neighbor cone is a triangular grid with exact uniform electrical weights

Pinned [Kind-Pasteur March 22 S20ak](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8), index 800/raw801. The source identifies the blue anti-diagonal from the transitive tournament. We determine **all edges and physical conductances within its entire one-flip neighborhood**, then compare restricted resistance to the full quotient.

## Source lesson, corrected

Write TT_n in increasing vertex order. Reversing (i,j), j>=i+2, creates exactly one nonsingleton SCC R_d on the interval [i,j], d=j-i+1, with p=i singleton components before and q=n-1-j after (zero-based coordinates). Denote the class by T_(p,q), d=n-p-q>=3. Conversely every nontrivial one-flip neighbor is exactly one such class. The SCC order makes (p,q) unique. Adjacent-pair flips return to TT_n and give n-1 silent flips. Hence the simple neighbor count is C(n-1,2); TT itself is not counted as a neighbor.

Inside R_d every Hamilton path either is the single ascending order, or uses the return last->first. In the latter case every intermediate vertex chooses independently to occur before the last vertex or after the first, with each list increasing. Consequently H=1+2^(d-2), also on T_(p,q) by ordinal joining. This is a path-list count, not the archive's explanation by cutting a single spanning cycle into exponentially many paths. R_d has one spanning cycle. Converse reverses the order of the singleton shores and is conjugate on R_d by reversal of its internal order. Thus blue (=self-converse, not strongly connected) is exactly p=q, of which there are floor((n-1)/2) nontrivial neighbors. Only (0,0) is strong, independently of self-converseness. In particular the source's early textual claim that all range-one tiles are black is false.

## The induced triangular grid theorem

Let G_n be the simple class graph under a single arc reversal. The subgraph induced by TT_n and its distinct neighbors has the following exact form:

* Delete the hub TT_n. Its remaining vertices are integer sites p,q>=0, p+q<=N=n-3.
* Two distinct sites are adjacent iff |p-p'|+|q-q'|=1.
* TT_n is the universal hub over those sites.

**Proof.** Flipping an edge within the single SCC cannot enlarge or move the SCC across a singleton, and hence cannot give a distinct same-size one-return class. A smaller one-return neighbor, if any, can be tested in the reverse direction as a growth move. A flip between SCCs reverses an originally forward edge. It either swaps two consecutive singleton components, merges all SCCs between the two endpoints when at least one intervening vertex exists or an endpoint is in a strong component, or creates a nonsingleton component completely separate from the old one. The last case cannot land in the neighbor set, since it has two nonsingleton SCCs.

Consider any growth move from T_(p,q). All old cyclic triples in R_d are exactly {a,b,v} with a,b the extreme endpoints of the return and v interior. A cross-component flip leaves them all untouched. Every cyclic triple of the target grid class must share a common two-vertex return edge. If the flipped edge joins two outside vertices spanning the core, the new triangles with a core vertex share at most one point with an old cyclic triple. So this is impossible. If one endpoint is in the core and the other is a nonadjacent outside singleton, a new triangle uses an intervening singleton; again it shares at most one point with an old cyclic triple. So only the immediately adjacent singleton on either side can join the core.

For d>=4, two distinct old triangles already force {a,b} as the target common edge. For an adjacent prefix singleton u, flipping u->v creates triangles {u,v,w} for every in-neighbor w of v in R_d. To share {a,b}, the only choice is v=a, whose sole in-neighbor is b. The other extreme b has d-2>=2 in-neighbors and an interior vertex is not an endpoint. The enlarged class is R_(d+1) in the order a,u,...,b, with the original return b->a (swap u,a). For the suffix there is exactly its dual move. When d=3, every core vertex has one in-neighbor; all three choices are related by rotating C3 and lead to the enlarged R4 as above. This proves both the adjacency characterization and the fixed-representative flip multiplicities from smaller to larger: 3 at d=3, 1 for d>=4. Symmetry gives the shrink moves by reversing the growth analysis. There is no other adjacency.

The grid has C(n-1,2) vertices and (n-3)(n-2) internal edges. In strict H orientation all grid arrows decrease p or q by1; H increases. Inside the grid the p,q position is retained, while H only retains p+q. Its intrinsic shortest-path distance is Manhattan distance (go through coordinatewise minimum without leaving the triangular domain). With the hub present distances between distinct sites are at most two.

## Physical conductance is uniform despite the threefold bias

|Aut(R3)|=3, while |Aut(R_d)|=1 for d>=4: the scores distinguish every site except the two tied pairs at the ends, and swapping either tied pair would reverse its arc. The ordered SCC decomposition prevents exterior automorphisms. Thus orbit masses are n!/3 on the d=3 boundary, n! elsewhere including the hub. In the [physical quotient](https://github.com/eliottcassidy2000/each-problem/commit/5304769bd66eac3bf64567f527e29b23f14015aa), C_uv=s_u W_uv. Growth W=3 only on the d=3 boundary, compensating exactly for its one-third mass. Hub-to-site W=1 because a unique arc of the fixed transitive representative yields each named interval. Hence **every edge of the entire induced cone has conductance n!**. Reverse grid shrink W=1 by detailed balance; hub shrink W=3 only on d=3.

The class count of strictly rising paths from the hub to R_n **inside this induced cone** is sum_{p+q<=N} binom(p+q,p)=2^(n-2)-1. The fixed-labeled-start count weights each d=3-start path by3 for its first growth step (if n>=4), others by1. It is therefore 3*2^(n-3)+(2^(n-3)-1)=2^(n-1)-1 for n>=4; n=3 gives one. These are not full-metagraph chain counts.

## Exact tree count and a quadratic resistance distortion

Let L_N be the ordinary combinatorial Laplacian of the triangular grid (without hub), g=C(n-1,2). Ground the hub. In units of n!, the reduced matrix is I+L_N. The ordinary unweighted cone tree count is det(I+L_N), and the physical count is (n!)^g times this determinant. Its resistance from hub to the top core R_n equals

    R_cone(TT_n,R_n) = [(I+L_N)^(-1)]_(0,0),(0,0) / n!.

Exact Bareiss checks:

| n | unweighted cone tree count | n! R_cone |
|---:|---:|---:|
|3|1|1|
|4|8|1/2|
|5|273|17/39|
|6|41580|14/33|
|7|28533888|5393/12784|
|8|88405369377|732993/1739681|
|9|1237203032965641|47353699/112419951|

The scaled resistance decreases to a finite positive constant C. Indeed the root is incident with three conductance-one edges for N>=1 (two grid neighbors plus hub), giving >=1/3, and adding grid vertices and hub edges decreases resistance by Rayleigh monotonicity. More explicitly, the infinite quadrant grid is the Cartesian product of two half-line paths. The endpoint spectral measure of the half-line combinatorial Laplacian has parameter theta in [0,pi], eigenvalue 2-2cos(theta), density (1+cos(theta))/pi. This follows by taking the finite path cosine eigenvectors cos((j+1/2) theta) with theta=k*pi/l for l vertices and endpoint squared weights 2/l*cos²(theta/2) (constant mode weight 1/l). Hence

    C = (1/pi^2) integral_0^pi integral_0^pi
          (1+cos(theta))(1+cos(phi))/(5-2cos(theta)-2cos(phi)) dtheta dphi
      ≈ 0.4211868437.

To justify taking the infinite grid limit independently of a spectral boundary condition, write I+L=D-A, D_ii=1+deg(i). Its Green expansion is sum_{l>=0} (D^-1 A)^l D^-1, row sums of D^-1 A bounded by 4/5. At any fixed walk length the root walk in the truncated triangular grid and in a growing square grid sees the same neighborhood once both are sufficiently large; tails are uniformly geometric. This proves that both sequences have the same infinite quadrant limit. The numerical constant is optional; the exact integral and the bounds 1/3<=C<=1 suffice.

The full physical metagraph has s_TT=s_Rn=n! for n>=4. Pass1061 gives R_full~2/(M n!), M=C(n,2). Thus

    R_cone/R_full ~ (C/2) M ~ (C/4)n².

Even allowing every possible first-step neighbor and all their induced edges loses a **quadratic** factor in physical resistance between these two classes. This is a controlled comparison of two actual admissible networks, not a claim about Hamilton-count extremality or all escape paths.

## Finite replay and archive lenses

All grid adjacency and per-board weights independently checked at n=5,6,7 using the exact full arc-flip class maps (56 and 456 classes at the latter orders), against the L1 rule and its 3/1 boundary biases. Weighted tree minors and scaled resistances through n=12 computed by exact integer Bareiss determinants of I+L_N and its root minor. The limiting integral was checked numerically by an ordinary midpoint quadrature; the asymptotic is proved independently above.

* [Two reversed arcs, complete formula](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/two-reversed-arcs-complete-hamilton-formulas-and-log-cubed-spectrum.md) distinguishes nested and crossing chord choices, but the quotient grid here keeps the actual endpoint position of one return.
* [Induced tiling cubes and graceful spines](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/metagraph_tiling_cubes_induced_square_sum_graceful_spines_20261213.md) treats an induced neighborhood, suggesting testing for hidden edges before applying a coordinate graph.
* [Two-square seam marked-block path formula](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/erdos-two-square-chord-seams-marked-block-path-formula.md) shows why two arbitrary seams cannot be assumed to interact like a single one-return core.
* Peer [Pascal sliding interval family](https://github.com/eliottcassidy2000/each-problem/commit/4ed367919ee25a755e69af2f6cecd8a4e5ca5534) and its equal-conductance correction concern several disjoint SCC blocks; here there is precisely one moving interval with variable length. Searches for a direct source-neighbor grid law in each-problem, abstract-structures, numerology, translations yielded no matching proof.

Next: can the entire two-flip neighborhood be decomposed into grid sheets with a finite explicit seam rule, or does it already require full interval interaction? 
