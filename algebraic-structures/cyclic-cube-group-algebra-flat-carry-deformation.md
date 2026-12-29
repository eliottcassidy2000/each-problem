# Flat carry deformation between cyclic and elementary-abelian group algebras

Fix a prime p and a>=1, and a parameter q. Define over F_p[q]
 A_q=F_p[q,x_0,...,x_(a-1)]/(x_i^p-q x_(i+1) for i<a-1, x_(a-1)^p).
The fiber at q=0 is the elementary-abelian group algebra F_p[C_p^a], after identifying x_i with g_i-1. At q=1 it is the cyclic group algebra F_p[C_(p^a)] (identify x_0=t and x_i=t^(p^i)). At any nonzero scalar q in a field extension it is likewise isomorphic to the truncated one-variable algebra: x_i=q^[-(p^i-1)/(p-1)] x_0^(p^i). These two different clock algebras therefore occur in one exact flat family.

For each integer 0<=j<p^a let e_j denote the squarefree-in-base-p monomial prod x_i^(j_i), where j_i are the digits. Write s_p(j)=sum j_i. Multiplication in this named basis is exactly
```
e_i e_j = q^[(s_p(i)+s_p(j)-s_p(i+j))/(p-1)] e_(i+j), if i+j<p^a;
          0, otherwise.
```
Proof: each base-p carry replaces p copies of x_i by q times x_(i+1), reduces digit sum by p-1 and introduces one q. Overflow is zero by the terminal equation. These products are associative without ambiguity: on sums below p^a the carry exponents telescope, and if a sum overflows either parenthesization vanishes. Thus the explicit free F_p[q]-module on all e_j forms an algebra satisfying the presentation; conversely every original monomial reduces to a linear combination of the e_j. The two homomorphisms are inverse on basis elements and generators, proving freeness and flatness directly. No deformation of the underlying finite groups is asserted.

At q=0 only carry-free addition survives; at q=1 all nonoverflow additions survive. The augmentation quotient has dimension one. The socle of every scalar fiber (annihilator of the augmentation ideal) is the one-dimensional line e_(p^a-1), as seen in either truncated polynomial presentation. Nilpotence index is a(p-1)+1 at q=0 and p^a at q≠0. Thus a highest-order shared interaction survives the deformation even though the number of active carry rungs changes.

In characteristic two, binary relabeling g^k↔prod h_i^(k_i) maps the cyclic augmentation basis (g-1)^j to prod(h_i-1)^(j_i) by Lucas' binomial theorem, as a linear map. It is not a ring map at q=0; the displayed interpolation is the exact correction. At p=2,a=3 the nilpotence indices are four and eight, the same two clocks of the motivating eight-state question. The carry count connects to the factorial digit-sum valuation in the [cyclotomic path-block law](https://github.com/eliottcassidy2000/each-problem/commit/28baba49dda39d86d3989daa95c2a6d7c1960251): both measure lost digit weight, but operate on different objects. This is a formal flat algebra family, not a realization theorem for dynamical, tournament, or psychological states.
