# Transfer 538 — S80: the tournament polynomial on the Kneser lattice has a literal Smith split

Archive source: https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1 (S80,HYP-1104–1121). We use the Petersen adjacency identity and carry it to every KG(n,2), rather than equating unrelated numbers.

Let A be the adjacency matrix of KG(n,2), n≥3, N=binom(n,2), k=binom(n−2,2), and f(x)=(x−2)(x−3). Let B be the n×N unsigned vertex-edge incidence matrix of K_n. Then
 A=J+I−B^T B, BB^T=(n−2)I+J, B1_N=(n−1)1_n.
The archived Petersen matrix identity follows immediately from these incidence relations (or the strongly regular equation). More generally f(A) has an integral splitting, not just spectral eigenspaces.

## Exact integral CRT split
Over Z^N put X=2I−A and Y=3I−A. They commute and Y−X=I. Their image sum is all the lattice and intersection is XY Z^N: if z=Xu=Yv, then z=(Y−X)z=XY(u−v). Consequently the simultaneous reduction map induces
 coker f(A) ≅ coker X ⊕ coker Y.
This holds also at singular values, not only after tensoring with Q. It is a named reduction map and supplies the two independent groups.

## Complete n-order first factor
Write α=n−1, β=1−N, g=gcd(α,β). Then for every n≥3
 coker(2I−A) ≅ (Z/α)^(n−2) ⊕ Z/g ⊕ Z/(α|2−k|/g).
Here g=2 precisely when n≡3 mod4, and g=1 otherwise. There is no zero determinant for these n, since k never equals 2.

Proof. X=I+B^TB−J. Factor its update as UV with U=[B^T,1_N], V=[B;−1_N^T]. The block presentation
 [I U; −V I]
eliminates either unit diagonal block integrally, proving coker(I+UV)≅coker(I+VU). The latter is the (n+1) square matrix
 [ αI+J   α1 ]
 [−α1^T    β ].
Use row relations (the transpose has the same Smith group). Set z_i=x_i−x_n for i<n, w=x_n. Subtract the nth relation from each of the first n−1 to get α z_i=0. The remaining rows are
 sum z_i+(2n−1)w+αy=0,
 −α n w+βy=0,
after removing the sum of α z_i relations from the bottom row. Taking z=sum z_i as a primitive coordinate among those n−1 finite cyclic generators leaves n−2 untouched copies Z/α. Eliminate z using its unit coefficient; the last two-generator relation matrix is
 [ α(2n−1)   α² ]
 [ −α n       β ].
The entry gcd is g because gcd(n,2n−1)=1. The determinant is α[(2n−1)β+α²n]=α(2−k). Smith's two-dimensional formula gives the result. If n is even, β≡1 modα. If n is odd, β≡1−α/2 modα; its gcd with α is gcd(1−α/2,2), giving the precise parity split.

## Petersen full polynomial
At n=5, X has cokernel (Z/4)^4. Y is the Petersen Laplacian L, with nonzero eigenvalues 2 (multiplicity5) and 5 (multiplicity4), hence critical group order 2^5*5^4/10=2000. To check its actual factors rather than order:
- Over F2, L=B^TB+J. B maps onto the four-dimensional zero-sum subspace of F2^5, with nondegenerate dot pairing on it; B^T is injective there. Thus B^TB has rank4. The all-ones edge vector is not in B^T's image (no five vertex labels have every pair sum1). The J update increases rank to5: the corresponding row functional is also independent. Nullity5 includes one free line, so four 2-primary factors with total valuation4 are all order2.
- Over F5, 2 invertible, the same stable elimination for L=2I+UV gives 2I+VU with top block 5I+J, off-diagonal ±4 and bottom2−10=−8. Schur complement mod5 is −J, rank1 plus one bottom pivot, nullity4. The free line leaves three 5-primary factors; total valuation3 means all order5.
So coker L=Z⊕(Z/2)^4⊕(Z/5)^3, and the actual archived polynomial matrix has
 **coker f(A_Petersen) = Z⊕(Z/2)^4⊕(Z/4)^4⊕(Z/5)^3.**
Its torsion order is 2^12*5³ =512,000. The four order-four lines are absent from the ordinary critical group; real eigenvalues alone do not identify the split.

The Kneser incidence construction also connects to S79's optimal-coloring carrier, but it is not itself a tournament Hamilton operator. S80's claim that every 7·3^j is forbidden as a tournament Hamilton count is false: j=2 gives 63, known physically achievable, independently checked in the smooth-spectrum proof. No blanket spectrum theorem follows from the polynomial coincidences.

## Checks and three archive lenses
156 exact modular nullity checks on orders 3..15, primes 2..37, agree with predicted cyclic factors of X. Two Petersen L nullity checks give 5 and4. These supplement the integral proof rather than infer higher Smith powers from finite-field rank.
- https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8 reciprocal/product equality at 42: the 2×2 relation matrix retains the product and its gcd separately.
- https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be difference-set coverage versus homology: incidence acts over actual named lattices, not aggregate eigenvalues.
- https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa dual root-system registers: one extra unit separates the polynomial factors integrally, a stronger assertion than simultaneous real diagonalization.
Peer comparison: https://github.com/eliottcassidy2000/proven-conjectures/commit/2a91d5becbeb8c32d29ed32b5fd1d452190cc03f Shannon's independently verified smooth 3,7 factorizations give the actual physical 63 witness and show why polynomial H values cannot be discarded by an unsupported forbidden-pattern extrapolation.
