# Two sigmas are barycentric S3, and pin reflection has an exact mod-four bias

Transfer 324/5413, actual index 60, [Opus March S2](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2). The archive correctly distinguishes the two involutions and verifies their order-three composition. The alleged mod-four dead end has an exact positive bias and an elementary proof through score-parity fibers.

## Literal barycentric S3 and all stabilizer counts

For each nonbackbone arc i<j−1 put (a,b,c)=(i,j−i−2,n−1−j), three nonnegative coordinates of sum d=n−3. Thus the triangular pin set is the simplex of weak compositions d into three parts. Pin swap P=(a b); tournament/converse-reversal swap T=(a c). They generate literal S3 on triples. The action is faithful for n≥4; at n3 the one coordinate is fixed by everything. T preserves H at every n by converse; the S3 action as a whole does not.

Coordinate orbits have size 1,3,6. Let
o1=1[3|d], o3=floor(d/2)+1−o1 (choose the repeated part), o6=(C(d+2,2)−o1−3o3)/6.
The simultaneous two-sigma fixed binary tilings are exactly constant on these orbits, hence 2^(o1+o3+o6)=2^floor((n²+3)/12). Equivalently use Burnside directly: each transposition fixes floor(d/2)+1 coordinates and each 3-cycle fixes o1, yielding this same count. At n→n+2 the original fixed-P count grows by n free bits, but the full S3 count grows only by the increment of this quadratic floor.

For the whole binary tiling cube of m=C(n−1,2) coordinates, define A=2^(o1+o3+o6), B=2^(o1+o3+2o6), C=2^(o1+2o3+3o6). These are fixed-coloring counts of all S3, a 3-cycle, and a transposition respectively. Exact stabilizers:
- all S3: A;
- precisely its C3: B−A;
- precisely one named C2: C−A, for each of the three choices;
- trivial: 2^m−B−3C+3A.
Divide each by its orbit length (1,2,3,6) to get complete orbit-size counts. The three C2 classes must first be combined before dividing by3. This is a closed all-order cube census, not an isomorphism-class count after forgetting the backbone.

## Exact triangle-parity invariance of the even-degree flip space

Work over ordinary integer tournament degrees d_i. If a set F of flipped edges has even incidence degree at every vertex, then every score change Δ_i is even, say 2k_i. Since sum Δ_i=0, sum k_i=0. The triangle count difference from c3=C(n,3)−sum C(d_i,2) is congruent modulo2 to −sum k_i=0, since C(d_i+2k_i,2)−C(d_i,2)≡k_i mod2. Thus *any Eulerian edge toggle preserves c3 parity*, even without a named Hamilton backbone.

More generally take the all-forward tournament as reference, and let x be backward nonbackbone bits. Put p_i equal to incident toggled edge count modulo2, the parity of degree change. Then
q(x)=c3 mod2 = sum_i (n−1−i)p_i + weight(p)/2 mod2.
Indeed write Δ_i=p_i+2k_i, and sum k_i=−weight(p)/2. Thus q depends only on the even-weight incidence vector p, not on the underlying cycle-space bits. Its polarization on that space is the ordinary F2 dot product. At n≥4 the free graph (complement of backbone path) is connected, so p is uniform on the even-weight space. Summing i^weight(p) times the parity character gives E[(-1)^q]=2^(1−n/2) for even n and 2^(-(n−1)/2) for odd n≥5. At n3 the lone free bit gives zero bias.

## Pin-sigma preservation probability, exact at every order

Fix the XOR y=x_e+x_(Pe) on each swapped P-coordinate pair. Given y, x is uniform on an affine fiber: one independent representative bit for each swapped pair, and all fixed-coordinate bits. Write δ=x+Px, the deterministic set of toggled arcs on that fiber. The two members of a swapped pair share the same right endpoint j=a+b+2 and their left endpoints are a,b. Therefore the incidence v=Bδ over F2 is the sum of y_(a,b)(e_a+e_b) on the graph of distinct a,b≥0 with a+b≤d. This graph on 0,…,d is connected (the star from 0 suffices), so its incidence has rank d. In particular v=0 on exactly 2^(−d) of the y-fibers.

The difference q(x+δ)+q(x) is affine in x on each fiber. Its linear variation when toggling both bits of a swapped pair is v_a+v_b by the polarization identity; when toggling a fixed bit (a,a,c), it is v_a+v_(2a+2). If all these linear variations vanish, connectedness forces v constant on 0,…,d. Choose a=floor(d/2): its fixed edge ends at 2a+2>d, outside the support of v, forcing that constant to be zero. Thus every fiber with v≠0 has exactly half preserving q, by an available fiber-bit toggle. On fibers v=0 the Eulerian lemma shows every member preserves q. This proves
**Pr(H(Px)≡H(x) mod4) = Pr(q(Px)=q(x)) = 1/2 + 2^(−(n−2)).**
The first equality uses the Rédei–Berge odd-cycle formula mod4, H≡1+2c3. At n3 it is one; at n7 17/32, approaching half from above. This is an exact count over the whole named tiling cube, not a probability over unweighted tournament classes.

Equivalently q(Px)+q(x) is a quadratic form on the m bits of polar rank 2d=2(n−3), zero radical character and positive Gauss sign. This can also be read from the fiber pairing proof, since the normalized Walsh sum is 2^−d, and the general quadratic Gauss formula forces this rank and sign. Verified independently by exact bitset quadratic elimination for n3…50: rank 0,2,…,94 and positive sign in every case.

## Orbit-level mod-four taxonomy

On the three left cosets of the tournament subgroup <T> in S3, the H-values may be genuinely three distinct integers, but their mod4 residues have only two choices. The parity triple is exchangeable because right multiplication by any S3 element permutes those cosets and the uniform cube is invariant. Any binary triple that is not constant has exactly two unequal pairs. Since each pair mismatch has probability (1−2^−d)/2, the fraction of cube points for which **all six coordinate transforms have the same H residue mod4** is 1−3(1−2^−d)/4=1/4+(3/4)2^−d. This statement is per cube point, not per S3 orbit with equal weight. It solves the mod-four preservation statistic without claiming whole H invariance.

Three archive lenses: [reflected folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477), [binary cut-cycle coordinates](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The peer's [switching quadratic law](https://github.com/eliottcassidy2000/each-problem/commit/761ac3bc7ba1ea52a802897c80ab8448ed11aa2d) treats another update whose exact information is a mod4 quadratic form. Here the S3-pin fiber has rank exactly 2(n−3), despite the much larger triangle cube. This does not resolve full integer Hamilton preservation, nor assume that the involution acts on tournament isomorphism classes.
