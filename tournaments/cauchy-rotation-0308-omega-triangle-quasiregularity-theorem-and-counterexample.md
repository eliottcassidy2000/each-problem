# S17: quantitative random quasi-regularity and strong deterministic counterexample for Omega_3

Pinned source [opus Mar6 S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755), T095 reports lambda_max/average degree approximately1.01 in random small tournaments. We prove a high-probability all-order estimate, derive a DRT law, and show that there is NO uniform deterministic near-regularity, even for strongly connected tournaments. Let Omega_3(T) have one vertex per directed triangle, with adjacency for intersecting vertex supports. Write N=C3(T), r_v=number of triangles containing v, lambda_uv=number containing the pair, and A the Omega_3 adjacency matrix.

## Exact incidence factorization and DRT case

Let B be vertex-by-triangle incidence, D pair-by-triangle incidence. If distinct triangles overlap in k=0,1,2 sites, then their B^t B entry is k and their D^t D entry is binom(k,2). On diagonal the entries are both3. Hence
A = B^t B - D^t D.
Its number of positive eigenvalues is at most n (positive subspace cannot intersect ker B). Since each triangle column of D has exactly three ones and each row sum<=max lambda, the squared operator norm of D is <=3 max lambda, so lambda_min(A)>=−3 max lambda. This gives a rigorous broad spectral asymmetry: positive scale O(n²), negative scale O(n).

For a triangle C={a,b,c}, its degree is exactly
deg(C)=r_a+r_b+r_c−lambda_ab−lambda_bc−lambda_ca,
by inclusion-exclusion removing C itself. For a doubly regular tournament lambda=(n+1)/4 at every pair and r=(n−1)lambda/2, so Omega_3 is exactly regular of degree 3lambda(n−3)/2 (Paley case included). This does not imply real-rootedness of its independence polynomial at unrestricted sizes.

## Uniform random tournament: ratio 1+O(log²(n)/n²) with high probability

In an independent fair labelled tournament, conditioning on the orientations incident to a fixed v gives r_v distributed as Bin(d_v(n−1−d_v),1/2): each triangle through v is a cross edge from an out-neighbor to an in-neighbor. Standard Hoeffding bounds and a union bound give simultaneously
d_v=(n−1)/2+O(sqrt(n log n)), r_v=(n−1)²/8+O(n log n).
Condition on the orientation of one pair u,v. Exactly one out of four independent orientations at each third vertex creates a triangle, hence lambda_uv~Bin(n−2,1/4). Uniformly over pairs lambda_uv=(n−2)/4+O(sqrt(n log n)) with high probability. All constants can be made absolute with failure probability O(n^-2) by taking a sufficiently large multiplier in the deviation thresholds.

Hence every triangle degree is 3(n−1)²/8−3(n−2)/4+O(n log n). Let mu be the average degree and sigma² the variance of these degrees. Then mu=3n²/8+O(n log n) and sigma²=O(n²log² n). By A<=B^t B in quadratic-form order, its second eigenvalue is at most the second eigenvalue of B B^t (or zero if there are fewer nonzero eigenvalues). B B^t has diagonal r_v and off-diagonal lambda_uv; it differs from
[(n−1)²/8−(n−2)/4] I + [(n−2)/4] J
in operator norm by at most its maximal absolute error row sum O(n^{3/2}sqrt(log n)+n log n)=o(n²). Consequently lambda_2(A)<=n²/8+o(n²), and mu−lambda_2>=cn².

For the normalized all-ones vector f on triangles, <Af,f>=mu and ||Af−mu f||²=sigma². Spectral expansion gives
(lambda_1−mu)(mu−lambda_2)<=sigma²:
indeed (lambda_1−t)(t−lambda_2)<=0 for every eigenvalue t; take the expectation under the spectral weights of f. Therefore
1 <= lambda_1/mu <= 1+O(log² n/n²)
with high probability. This is substantially sharper than simply using the max row bound O(log n/n) and explains why random small charts appear almost regular. It is probabilistic, not a universal property.

## A strongly connected family with unbounded ratio

Take a large block L equal to the cyclic 3-part tournament with each part a transitive m-vertex tournament, m>=2 (3m vertices total). Its cyclic triangles are exactly the m³ triples taking one site from each part. Their intersection graph has degree m³−(m−1)³−1=3m²−3m. Follow L by t=m^6 directed-triangle blocks in ordinal order. Choose a representative r_i per block (L is block0), and for each consecutive pair reverse just the arc r_i→r_(i+1). Each block is still strong, and adjacent blocks have directed edges both ways, so the entire tournament is strong.

No triangle projects onto blocks spanning more than two seams: in three distinct blocks with smallest-to-largest edge forward, the other two edges must be reversed, which requires consecutive block indices and all three reps. Within two adjacent blocks, a cyclic triangle must contain their reversed seam pair and a third vertex in one of the two blocks; no such triangle can span nonadjacent blocks. The within-block cyclic triangles are untouched.
Thus each large-block vertex lies in at most m²+3m+2 triangles (one seam and one three-block triple); each of the three vertices of its adjacent small block is in at most 3m+8; every remaining small-block vertex is in at most8 (one local triangle, two seams with two candidates each, and at most three consecutive-block triples).
Every conflict edge is counted by at least one common physical vertex, so average Omega_3 degree <= sum_v r_v²/N. Here N>=t=m^6, hence
mu <= [3m(m²+3m+2)²+3(3m+8)²+192t]/t <=215
for m>=2, using m²+3m+2<=3m² and 3m+8<=7m. Meanwhile the induced subgraph of triangles lying wholly in the large block is exactly the earlier regular intersection graph, so lambda_max>=3m²−3m, by its constant-vector Rayleigh quotient. Accordingly lambda_max/mu >=(3m²−3m)/215→infinity.
The construction is a literal strong tournament with sparse seams; it rules out deterministic quasi-regularity, unlike a trivial disconnected ordinal-sum example. The density assertion from random samples cannot be applied uniformly.

Roots S17 incidence-clique and spectral observation, S4 Fano-Paley BIBD/S298, S172 strong cyclic macro seam, S300 signed spectral mixture. Peer [actual strong-block alphabet](https://github.com/eliottcassidy2000/each-problem/commit/a913b369c747a8bbbcc0011aa757b7fd9d0a117a) distinguishes block structure before aggregation. Here the rare seam repairs strong connectivity without forcing uniform triangle exposure. No universal real-rootedness or Chan–Pak proof is claimed.
