# Integral relational obstruction in every exterior degree

Conversation-corpus passage 72 (lines 36955–37360). The degree-two complete-graph critical group described there is a special case of an exact exterior algebra theorem. This is a coefficient-lattice theorem, not a construction of an absolute shtuka or a proof of an unrelated open problem.

Let X be an n-element set, n>=2. Let V=Z^X, u=sum_x e_x, epsilon:V->Z send every basis vector to 1, W=ker epsilon. In exterior degree k define delta=u wedge (-), and partial=contraction by epsilon. Both square to zero and partial delta+delta partial=n id. Put B_k=im delta in exterior degree k and C_k=ker partial there.

**Theorem.** For 1<=k<=n there is a natural isomorphism

    exterior^k V / (B_k+C_k)
       ~= exterior^(k-1) (W/nW divided by the class of u)
       ~= (Z/n)^(binom(n-2,k-1)).

Here the class of u in W/nW means the canonical class of u-n e_x; any choice of x gives the same class. All exterior powers on the right are over Z/n. The decomposition as free cyclic factors is noncanonical, but the first isomorphism is equivariant under permutations of X. At k=2 this is the complete-graph critical group. At k=1 it is Z/n; at k=n it is zero.

Proof. Choose x and put e=e_x. V=W direct sum Z e. Hence exterior^k V is exterior^k W direct sum e wedge exterior^(k-1) W. Contraction is projection to the second summand's W coefficient, so C_k=exterior^k W. Write u=n e+w, w=u-n e. Contracting delta on a general element a+e wedge b gives n a-w wedge b (with a in exterior^(k-1)W and b in exterior^(k-2)W). Thus the image of B_k under contraction is

    n exterior^(k-1)W + w wedge exterior^(k-2)W.

The vector w is primitive: in the basis e_y-e_x (y!=x) it has every coordinate 1. Extend w to an integral basis of W. The quotient has exactly binom(n-2,k-1) surviving basis directions, each of exact order n. Changing e changes w by a multiple of n, proving the canonical formulation. For k=1 interpret negative exterior powers as zero.

Consequences:
* The full positive-grade obstruction is (Z/n)^(2^(n-2)), with its graded multiplicity polynomial z(1+z)^(n-2). The scalar order n reappears at every intermediate grade, and every prime power dividing n supplies the same Pascal multiplicity under CRT.
* Over a field of characteristic not dividing n, partial delta+delta partial gives the direct sum of these two subspaces. Over a field of characteristic p dividing n, the intersection B_k intersect C_k has dimension binom(n-2,k-1), exactly the lost gluing rank. Indeed u lies in W and is nonzero, and the intersection is u wedge exterior^(k-1)W. To see this, decompose a generator as a+e wedge b; contraction of u wedge (a+e wedge b) is -u wedge b, so when zero the e component also vanishes. Conversely every displayed element belongs to both spaces. The same rank as the cokernel is forced by rank-nullity, since the sum of the two ranks is the full exterior rank.
* Over Z the two sublattices have zero intersection: in the rational direct decomposition they are complementary. The obstruction is a nonsplit *integral embedding*, not an intersection over Z. Reducing modulo p exposes the hidden overlap exactly.
* At n=4 graded multiplicities are 1,2,1,0; at n=5 they are 1,3,3,1,0. The latter is a precise Pascal relation between the four-site and five-site registers, independent of coincidences in tournament isomorphism counts. At n=57 the order-three obstruction has binom(55,2)=1485 independent cyclic factors of order 57. This does not constrain existence of a 57-regular Moore graph without an actual map into its branch relations.

Numerical replay: 105 (n,k,p) modular ranks, 2<=n<=12 and p dividing n among 2,3,5,7,11. Construct the matrix of wedge multiplication by the all-ones vector in the (n-1)-coordinate basis of W; row elimination gives the predicted quotient rank at every grade. The integral basis proof certifies all sizes.

Links to past archive structures: [binary cut/cycle charts fail at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and the peer's [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8). The new graded formula is for the complete simplex contraction, not the Laplacian of an arbitrary tournament, nor GLMY path homology.
