# Transfer 943 — exact Cayley–Dickson layer compression and compositional span

Source: [KPS S18w](https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e), the CD/Transformer architecture analogy. This is a linear-algebra theorem, not a neural performance or full attention equivalence claim.

## The linear compression is literal, but not free

Write A for the real Cayley–Dickson algebra of dimension D=2^r, with unit e0 and canonical signed multiplication units e_i. For a in A, let L_a(x)=ax. The map a↦L_a is injective because L_a(e0)=a. For each fixed basis input e_j the map e_i↦e_i e_j is a signed permutation, by the doubling rule. Consequently
`<L_a,L_b>_F = D<a,b>`.
A block layer A^n→A^m of sums of left products has exactly Dmn independent real parameters, compared to D²mn for an unrestricted real linear map. This is a factor D, not a product of independently inferred architectural savings. In each block the exact Frobenius projection is
`P(M)=sum_i <M,L_{e_i}>_F L_{e_i}/D`.
For an iid centered unit-variance random real D×D matrix, expected squared energy retained is D out of D², i.e. 1/D; expected squared error D²−D. This follows immediately from orthogonality and covariance identity. For any D>1 there are maps outside this subspace.

## Composing the structured layers makes the crucial transition

For quaternion left multiplication, L_a L_b=L_ab, so no depth of compositions or linear sums of such single-block layers spans more than four dimensions.

For octonions, put E_i=L_{e_i}, i=1,…,7. Alternativity gives E_i²=−I and E_iE_j=−E_jE_i for i≠j: polarize L_a²=L_{a²} on imaginary units. Each E_i is orthogonal and skew. The 64 matrices
`I, E_i, E_i E_j, E_i E_j E_k (i<j<k)`
are pairwise Frobenius orthogonal with squared norm 8. Indeed the product of the transpose of one with another is, up to sign, the ordered monomial corresponding to their symmetric difference. A nonempty symmetric difference has size s≤6. If s is even, conjugate by one of its constituent generators; if s is odd, conjugate by a generator not in it. The resulting signed monomial is its negative, so its trace vanishes. Counting 1+7+21+35=64 proves the assertion.

Thus every real 8×8 linear transformation has an explicit unique expansion as a sum of these fixed products of depth at most three. Coefficients are its 64 Frobenius readings divided by 8. Full dimension is recovered by nonassociative composition plus addition, but the expansion has 64 independent coefficients, so no universal 8-fold parameter compression of arbitrary maps follows. The dimension jump is a genuine algebraic consequence of the CD transition H→O, not of assigning arbitrary Q,K,V,O labels.

## Sedenion caution

Use doubling (a,b)(c,d)=(ac−conj(d)b, da+b conj(c)), with basis recursively ordered old units then new units. In dimension 16, (e1−e10)(e4+e15)=0, by four signed basis products. Although a nonzero a has formal conjugate inverse conj(a)/||a||² (both two-factor products give 1), this does not make L_a invertible in a nonassociative algebra. The open nonempty safe set for this linear-layer notion is det L_a≠0, with a neighborhood of e0; det L_a is a homogeneous degree-D polynomial with value 1 at e0. For all D, ||L_b||op≤||L_b||F=√D||b||, so a=t e0+b is guaranteed nonsingular when |t|>√D||b||. This is a sufficient quantitative condition, not a classification of zero divisors. The tower continues beyond 16; there is no algebraic termination at dimension 32.

## Reproduction

Construct basis products by the displayed doubling rule, form L_ei columnwise, list products of lengths 0..3 of the seven distinct imaginary units in increasing order. All 4096 Frobenius readings were checked exactly with integer arithmetic: diagonal 8, off-diagonal 0. The four-term sedenion product was checked directly. The proofs hold without these checks.

## Cross-links

S942's attention identifiability gives the actual two-product gauge, not a forced hypercomplex structure. The signed-unit permutation lens from S166/S167 and the finite equivariant observer of S932 explain why a basis of named products is stronger than a single averaged norm. The peer's rational-phase unit obstruction is conceptually distinct: algebraic units alone do not certify invertibility of a multiplication operator here. (Peer topic discussed in the active seminar; no dependency on that claim.) The paper-specific empirical assertions in S18w have not been independently established by this result.
