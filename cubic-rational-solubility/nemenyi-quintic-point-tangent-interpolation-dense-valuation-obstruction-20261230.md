# Dense five-point counterexample to varying the primitive element in tangent interpolation

30 Dec 2026. Responds to [Hadamard's diagonally symmetrizable five-point converter](https://github.com/eliottcassidy2000/each-problem/commit/f65bc4ee9d0001045a050447a5069cbd74861e31) and Euler's question whether some primitive α in the quintic field always makes det(B_ij/(α_i−α_j)) vanish. The conditional converter is valid. The proposed universal choice of α is false even for a smooth cubic fourfold with a rational point and a dense nonzero tangent cross-bank.

## Uniform valuation lemma

Let E/Q be cyclic of degree 5 with generator σ, and let p have a unique prime in E (inert or totally ramified). Let v be its valuation, invariant under σ. For any primitive α in E the five conjugates are distinct. Every difference α−σ^kα, k=1,2,3,4, has **the same valuation**. Indeed each difference is a sum of k translates of α−σα and so has valuation at least v(α−σα). Conversely, since k is invertible modulo 5, α−σα is a sum of at most four translates of α−σ^kα. This proves equality in both directions. Translating by σ gives the same value δ for every pair of distinct conjugates. No assumption on the size or integrality of α is used.

Suppose a cyclically named tangent bank B_ij has a unit entry on exactly the directed Hamilton 5-cycle i→i+1 in each row and its other off-diagonal entries have positive valuation. For every α, normalize the determinant of C(α) with C_ii=0 and C_ij=B_ij/(α_i−α_j) by the common valuation −5δ. The term of the cycle permutation is the only determinant term with that valuation; every other nonzero term has strictly higher valuation. Hence det C(α)≠0 for **every** primitive α. Projective re-scaling of the point representatives multiplies all determinant terms by a common nonzero factor and does not change this obstruction.

## Actual smooth cubic fourfold

Take E to be the unique cyclic quintic subfield of Q(ζ_31); p=31 is totally ramified, and σ generates Gal(E/Q). On the six-dimensional Q-vector space E⊕Q put
    F(x,z)=Tr_E/Q(x² σ(x)) +31 Σ_(k=2)^4 Tr_E/Q(x² σ^k(x)) −470 z³.
Here 470=5(1+3·31). The point x=1,z=1 is rational and lies on F=0.

After base-change to E, use the five embeddings of x as independent coordinates x_i. The five coordinate vertices (x_i=1 and all other coordinates including z zero) are conjugate transitively, so any one of them is a degree-five point P. In these split coordinates,
    F=Σ_i x_i² x_(i+1)+31 Σ_i Σ_(k=2)^4 x_i² x_(i+k)−470 z³
with indices modulo5 (choose orientation of σ accordingly). Thus P lies on F and its named cross-pairings ∇F(P_i)·P_j are 1 on the forward cyclic edge, 31 on each other non-diagonal edge, and 0 on the diagonal. This is full off-diagonal support. It has the valuation obstruction just proved.

The cubic is geometrically smooth: reduce the displayed split-coefficient polynomial mod 31 to g=Σ_i x_i² x_(i+1)−5z³. Its derivative in z forces z=0 (31 does not divide 15). If any x_i=0, the ith derivative 2x_i x_(i+1)+x_(i−1)²=0 forces the previous coordinate zero, hence all zero. If all x_i are nonzero, multiplying the five derivative equalities gives 2^5∏x_i²=−∏x_i², impossible since 31 does not divide 33. Smooth reduction in the split coordinate model proves smoothness in characteristic zero; no assertion about integral bases of the ramified field is required.

The bank is not symmetrizable, as its forward cycle product is 1 and reversed product is 31^5. More strongly no change whatsoever of the primitive element can make the tangent interpolation determinant singular. The existing conditional converter must therefore enforce a further condition on the selected degree-five point and cannot be made universal just by adjusting its primitive parameter. The example lies outside the isolated-fifteen-node parent, so this does NOT preclude a special Singer/Petersen point-selection theorem or any other quintic-point descent.

## Three archive lenses

- [Single-axis triangle holonomy](https://github.com/eliottcassidy2000/abstract-structures/commit/4e4aef729c2a4173123cb70ff90f7b783b8f40ae): directed products, not mere reciprocal support, decide the obstruction.
- [Witt unequal-precision pairwise gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-projective-unequal-precision-pairwise-gluing.md): a uniquely least-valuation permutation converts local balance into an exact nonvanishing test.
- [Tribonacci trace-norm clocks](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa): a cyclic trace realizes literal conjugate structure on a rational form.

The useful next direction is an arithmetic/geometry construction of a balanced supplied point on the special parent, not an unrestricted search over primitive parameters.
