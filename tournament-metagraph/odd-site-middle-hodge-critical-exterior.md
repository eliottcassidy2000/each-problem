# Odd-site middle Hodge transport and the complete-graph critical group

Take n=2k+1>=3, W={x in Z^n: sum x_i=0}, K=exterior^k W and a=(1,...,1). With the oriented ambient Euclidean star, set J=i_a∘*. This generalizes the five-site transport of the three-mark discussion.

Then J is an integral endomorphism of K,
```
J² = (−1)^k n I,
J sigma = sign(sigma) sigma J,
J(K) = n exterior^k(W*) = n K + u wedge exterior^(k−1) W,
u=n e_n−a.
```
In particular the cokernel is canonically exterior^k of the critical group of the complete graph K_n. Its nonunit Smith factors are all n, with multiplicity binom(2k−1,k); all remaining factors are 1. These are statements over the integral lattice even when n is composite.

For the proof extend scalars to the Euclidean hyperplane a-perp. The ambient star followed by contraction along a restricts, up to the orientation sign, to sqrt(n) times the middle Hodge star there. Its image lies in exterior^k(a-perp), and integrality in the ambient exterior lattice follows from the signed coordinate formula. The intersection of that real space with exterior^k Z^n is exterior^k W, because the primitive sum map splits over Z. The square and permutation relation follow from the ordinary Hodge identities. The unit volume on a-perp is 1/sqrt(n) times the oriented wedge of an integral basis of W, since a basis e_i−e_n has Gram I+J of determinant n. Consequently the middle star sends exterior^k W onto sqrt(n) exterior^k(W*), by passing from complementary integral basis wedges to dual wedges. Multiplying by sqrt(n) yields the image formula.

Projection of Z^n to a-perp is W*=W+Z(u/n); expanding wedges uses at most one factor of u/n. The image of the complete-graph Laplacian nI−aa^T on Z^n is exactly n W*. The universal property of exterior powers now gives
`coker J = exterior^k(W/(nW+Zu)) = exterior^k Kcrit(K_n)`.
The complete-graph critical group W/(nW+Zu) is (Z/n)^(n−2): modulo n the vector u is primitive, since its coordinates in the basis e_i−e_n are all −1. Exterior powers give the stated Smith factors, including the unit count by the rank of K.

Thus the canonical obstruction is not special to five sites. What is special at five is that the middle exterior degree is two, so K is literally the signed graph cycle lattice. For larger odd n, this is a higher exterior register and does not by itself supply a tournament tiling realization.
