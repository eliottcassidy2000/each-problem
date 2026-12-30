# Transfer 646 — genuine 8-to-3 tournament observer, and its modular splitting law

[Source S116m11](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1) invokes an 8-to-3 projection and a Jordan exception without supplying an intertwining map. Here is a literal all-order projection with exact Jordan behavior. It does not identify a Vitali class with a Jordan block or prove the claimed golden exceptional parameter.

On the m=binom(n,2)-dimensional labeled tournament arc cube, let A be the adjacency operator summing all one-arc flips. Mark one vertex, put r=n−1 and h=m−r. The rooted score k is the number of outgoing root arcs. Functions of k form an invariant (r+1)-dimensional subspace U of all functions on the 2^m boards. Explicitly
(Bf)(k)=h f(k)+k f(k−1)+(r−k) f(k+1),
where endpoint coefficients vanish. This is a faithful description of the observer submodule, not a full encoding of tournaments.

Over characteristic zero, the score observer is a direct summand: A is symmetric and U's orthogonal complement is invariant. Its spectrum is h+r−2j, j=0,...,r, one each. Indeed binary character sums of root-coordinate subsets of size j are symmetric and independent eigenfunctions of the r-cube operator; flipping nonroot arcs adds h. In particular n=3 has eight boards, three score values and quotient eigenvalues 3,1,−1, not an intrinsic Jordan defect.

## Exact characteristic-two condition
Over F2, let N=A+(m mod2)I. In the group algebra of the elementary abelian arc cube, set y_i=g_i−1. Then y_i²=0 and N is multiplication by sum_i y_i. A linear change of the y variables taking first variable to that sum gives the same square-zero polynomial ring. Thus every Jordan block is of length 2, with 2^(m−1) blocks for m≥1.

On U the same shifted operator has diagonal r mod2, lower coefficient k mod2, upper coefficient (r−k) mod2.
* If r is odd, rows k=2i and 2i+1 are identical, with ones in their two positions, and pairs are disjoint. Rank=(r+1)/2; U has only length-two blocks.
* If r is even, even rows vanish, and each odd row has ones at the two adjacent even indices. These r/2 rows are independent (path-edge incidence over F2). U has r/2 length-two blocks and one length-one block.

The score submodule can split equivariantly iff r is odd, i.e. n is even. For odd r, each Jordan chain of U can be completed to a chain basis of the full space by extending independent images in ker N=im N and taking preimages, keeping the given generators. For even r a complement would create at least one length-one block in the full module, impossible. Hence at n=3 the three-dimensional score observer DOES have a modular nonsplitting obstruction, while its real version splits. This explains precisely the 8→3 observation without claiming any golden parameter identity. Projection onto the rooted score is not a complete graph invariant.

## Exact checks
Construct the (r+1)×(r+1) binary matrix for n=2..51, verify each row of its square vanishes and its rank by XOR elimination. 1,375 exact row/rank checks, zero discrepancies. For n=3, N on U has rows (0,0,0),(1,0,1),(0,0,0): one J2 and one J1, against the full cube's four J2 blocks.

Cross-links: [S116m11's projection claim](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1), [binary cut/cycle charts fail to split at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). Contrast the [concurrent K3 invariant projector](https://github.com/eliottcassidy2000/each-problem/commit/ff8b9a38b332653b72e1a47bfed68c5d5796947c), where dividing by two at prime three is safe. In this binary cube dividing by two is illegal and the actual splitting depends on n. No Hamilton coverage or general projective-cubic solubility conclusion follows.
