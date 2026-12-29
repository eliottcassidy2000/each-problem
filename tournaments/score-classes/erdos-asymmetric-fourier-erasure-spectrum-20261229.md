# Marked Hodge erasures from asymmetric Fourier blocks

Extends [Gauss's equal-subgroup Fourier compression](https://github.com/eliottcassidy2000/each-problem/commit/4cd3be0faeb59e391a1d5c64c9c83486ef816be0) and [Euler's root-free read criterion](https://github.com/eliottcassidy2000/each-problem/commit/412d8be7c9f7fb24ce465b2dc6be5313a751cdcf). This is an exact finite-group statement, not a hardware claim or arithmetic geometry proof.

Let E be a finite abelian group with perfect symmetric pairing, A,C≤E, and P_A,P_C orthogonal projections onto the normalized A- and C-coset states. Put L=A∩C^⊥. In the coset basis the compressed Fourier transform P_A F P_C is zero unless output z+A lies in (A+C^⊥)/A and input x+C in L^⊥/C. Indeed F of a C-coset state is supported on C^⊥ with size sqrt(|C|/|E|) per coefficient, and the intersection of z+A with C^⊥ is empty or a coset of L. Pairing against the A-superposition sums the character of x over this L-coset, giving zero unless x annihilates L and otherwise amplitude |L|sqrt(|C|/(|A||E|)). The active labels are canonically C^⊥/L on the output and L^⊥/C on the input; their pairing is perfect, so the active block is a scalar times their unitary character table. Its rank is |E|/(|C||L|), and all nonzero singular values are sqrt(|L|/|A|).

For a gradient subgroup B and bank R of named edge coordinates, take A=B∩ker(R), C=B. The residual Hodge ambiguity is literally L=K∩ker(R), K=B∩B^⊥. Thus the mixed compression's rank and singular value give its exact cardinality; full reconstruction iff rank=|E|/|B|. An erased read means deleting that named constraint before constructing A, not modifying the scalar unmarked spectrum.

## Exact arbitrary rooted bank

Complete graph n vertices, r≥1 pinned roots (r<n), modulus q, nonroots m=n−r. Let g=gcd(n,q), h=gcd(r,q). The gradient potential is unique with pinned roots zero. On each connected component of the read graph it must be constant; every root-containing component has value zero. Let s_1,…,s_c be the sizes of the remaining components. For c=0 the residual size is 1.

If any root-containing component contains a nonroot, the harmonic Laplacian equation at that nonroot forces Σs_i t_i=0 in Z/q. At each unrooted component, n t_i=0. Write t_i=(q/g)a_i, a_i mod g. Thus

    |L|=g^(c−1) gcd(g,s_1,…,s_c).

If no root-containing component contains a nonroot, every free vertex belongs to an unrooted component and Σs_i=n−r. The equations are n t_i=Σ s_j t_j. Subtract the last component's equation: write t_i=t+z_i with n z_i=0 for i<c. The remaining equation is r t=Σ_{i<c} s_i z_i. Possible right-hand sides in Z/q must lie in r(Z/q), equivalent to zero mod h. The homomorphism from (Z/g)^(c−1) to Z/h with coefficients (q/g)s_i has image size h/gcd(h,(q/g)s_1,…,(q/g)s_{c−1}). Every good tuple admits h choices of t. Consequently

    |L|=g^(c−1) gcd(h,(q/g)s_1,…,(q/g)s_{c−1}).

For c=1 the empty gcd is h. This expression is independent of which component is last because the original equations were symmetric. This proves all named erasure thresholds by applying the same formula to the surviving read subgraph, including composite precision. For r=1 it reproduces Euler's connected/two-component criterion: if there are two components with root and nonroot vertices together, s_1 must be coprime to g; if the root is isolated then h=1. If g=1, h can still matter for r>1.

Exact replay: all read subsets at n=3,4,5, all r=1,…,n−1, q=2..6, total 21,520 cases. Independently list free potentials in (Z/q)^m, filter n x_i=Σ x_j and equality along each read edge; count and compare the formulas. No error. The asymmetric compression proof uses finite group orthogonality, not empirical spectra.
