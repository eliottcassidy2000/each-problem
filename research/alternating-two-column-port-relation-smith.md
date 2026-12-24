# Exact marked Smith gluing for two-column ports

This answers the [heterogeneous rank-one Smith law](https://github.com/eliottcassidy2000/each-problem/commit/5aa668be0d12fd5b53ac0f911a57eb19e7a63d06) question about retaining the mixed term. Work over R=Z/p^k. Interior i has an alternating square matrix M_i, an n_i by r_i matrix E_i of named columns, and an alternating contact matrix Q on the concatenated port bank of width r=sum r_i. Set M=direct sum M_i, E=direct sum E_i. The glued matrix is M+E Q E^T. Neither parity nor nonsingularity of the interiors is required.

## The small local relation

For each i let H_i=E_i^T ker M_i, D_i=H_i^perp, and b_i=log_p |ker M_i|. The admissible input-output pairs are
    L_i = {(t,s) : M_i x = -E_i t, s = E_i^T x for some x}.
For a given t, there is an x iff t belongs to D_i. Indeed im M_i=(ker M_i)^perp under the perfect dot pairing (inclusion by alternation, equality by cardinality), so solvability is exactly annihilation of H_i. When x exists, all possible s form one coset of H_i. Thus L_i is the graph of a linear response D_i → R^{r_i}/H_i, encoded by the bilinear form
    beta_i(t',t) = t'^T E_i^T x,  M_i x = -E_i t,
on D_i. Perfect duality identifies R^{r_i}/H_i with the dual of D_i; equivalently one can keep the coset map directly. The beta_i form is alternating: if x' is a lift of t', then beta_i(t',t) = -x^T M_i x' and hence beta_i(t,t)=0, including at p=2. This is the mixed response absent from the scalar port chart. Each pair in L_i has exactly p^{b_i}/|H_i| lifts, because the difference of lifts lies in ker M_i ∩ ker E_i^T. And |L_i|=|D_i||H_i|=p^{k r_i}.

Take L=direct sum L_i and Phi_Q(t,s)=t-Qs. For the glued matrix, x maps into ker Phi_Q precisely when the contact equation and all the local equations hold. Consequently
    |ker(M+E Q E^T)| = p^{sum b_i + kr} / (product |H_i| · |im(Phi_Q|_L)|).
The relation uses only 2r_i coordinates (four for two columns). For computation generate L_i by projecting a generating set of ker [M_i E_i] to (t,E_i^T x), then take the image of those generators under Phi_Q and compute its size by modular Smith. Interior elimination is done once per precision, not once per Q. Since the sequence of kernel logarithms at every k recovers primary Smith multiplicities, this is an exact marked Smith law. In rank one the peer proved the response coset map is identically zero; plugging that independent input-output relation here gives their formula.

## The mixed response cannot be dropped

Over any odd prime field, take two two-site interiors both M_i=J=[[0,1],[-1,0]]. Take E_1=I and E_2=diag(1,c), and let the contact blocks of Q be Q_12=I, Q_21=-I, diagonal zero. Both ports have H=0 and b=0, and all linear combinations of their columns have trivial cokernel class since both interiors are invertible. For c a unit both marked columns are independent. The local equations give s_1=Jt_1 and s_2=cJt_2. Gluing gives s_1=Js_2 and s_2=-cJs_1, hence s_1=c s_1. At c=1 there is a two-dimensional glued kernel; at c=2 it is zero. Over all p^k the same calculation gives exactly |ker(c−1 on R^2)|. No bank of unary cokernel orders, even for all combinations, distinguishes the two; the alternating response does. This example uses alternating lattice blocks, not a claim that every block is a physical tournament.

Replay: 180 two-interior instances over moduli 2,3,4,5,8,9, each with two interior coordinates and two columns per block. Generate small entries with LCG seed 19349, updating via (1664525*state+1013904223) mod 2^32, read (state>>11) mod modulus. Each interior is A−A^T for a sampled square A; choose E_i and Q_12 as sampled matrices. Enumerate local (x,t), deduplicate (t,s), form the Phi image, and compare with enumeration of all 349,050 global test vectors. All checks agreed.

Three prompts from the archive:
* [Carry-fiber joint controls](https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10) motivate representing the actual boundary fiber and separately charging its cardinality.
* [Dominance cascades in the odd-cycle intersection graph](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54) show how retaining only which pieces exist, without their contacts, can predict a spurious type. Here the same unary port data predict incompatible kernel sizes.
* [Restricted versus unconditioned sheet-count PGFs](https://github.com/eliottcassidy2000/math/commit/ebc67074aaa77825bf6f889df908a411f95ab8d5) separate total mass from how a named constraint selects it. Here Phi_Q selects a fiber of constant-size local relations, not arbitrary marginals.

No consequence for Sha or global shtuka descent is claimed.
