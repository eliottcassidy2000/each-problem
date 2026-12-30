# A rational degree-four Schur polynomial has no stable three-site equal-clock alias

This resolves negatively the next rung of Hadamard's degree-two Schur-stable polynomial → equal-clock Gram-stable alias lemma, as discussed in the 2026-12-30 cubic collaboration. It is an obstruction to a sufficient representation, NOT physical instability.

Take
    f(z)=(2+2z+z²−2z³+2z⁴)/5.
It satisfies f(1)=1 and |f(z)|≤1 on the entire unit circle. Indeed
    f(z)=(1+2z+2z²)(z²−2z+2)/5.
The first factor is the reciprocal polynomial of z²+2z+2, so on |z|=1 its modulus equals |z²+2z+2|. Multiplying the unreflected quadratics yields z⁴+4. Thus |f(z)|=|z⁴+4|/5≤1. This is literal all-pass root reflection preserving the physical modulus; equality occurs at every fourth root of unity. The proof is exact rational algebra.

Suppose any real 3×3 equal-clock K on sites 0,1,2 gives physical polynomial f(z)=Σ K_ij z^(i+j) and a diagonal Gram contraction with its named positive marginals r=K1,s=K^T1. The joint block
    [[diag(r),K],[K^T,diag(s)]]
is positive semidefinite. Transpose K (exchange shores), then average the two feasible joint blocks. Because equal clocks preserve the physical sum, this supplies a symmetric feasible alias with average margin μ and PSD blocks D_μ±K_sym. This remains valid with zero margins, by continuity or directly using the block inequalities.

Every symmetric alias of the displayed f is
    K_x=[[2/5,1/5,x],[1/5,1/5−2x,−1/5],[x,−1/5,2/5]],
where x is any real number. Its margin μ satisfies μ_i=Σ_j K_ij. The middle diagonal of D_μ−K_x is the sum of its two off-diagonal weights, 1/5−1/5=0. But the adjacent off-diagonal entries of D_μ−K_x are −1/5 and +1/5, nonzero. A PSD matrix with a zero diagonal must have that entire row and column zero (2×2 principal minors). Thus D_μ−K_x cannot be PSD for ANY x. No symmetric alias, hence no possibly nonsymmetric real alias, exists. A complex alias with positive real margins also cannot help: entrywise real part of its positive Hermitian block is a real PSD block with the same real polynomial and margins.

This is the requested strict degree-four barrier even with freedom to choose both original margins. It does not contradict the real degree-two equivalence, and does not rule out other clock factorizations or larger carriers. The obstruction uses the physical degree-four polynomial and the prescribed minimal three clock sites only. No failure of the actual IV recurrence is asserted.

More general immediate necessary condition for any real symmetric three-site alias with f(z)=a+bz+cz²+dz³+ez⁴: the middle diagonal of D−K is (b+d)/2. Therefore b+d≥0, and equality requires b=d=0. This is a cheap linear-plus-support screen before solving the single free x parameter. Our Schur-stable f has b+d=0 but nonzero b,d.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec (odd/even split failure), https://github.com/eliottcassidy2000/math/commit/487189c9622e0ae5837eab28256fd039898c60d0 (two-atom Verblunsky termination), https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138 (transpose collisions). Hardy's invisible lattice and Hadamard's convex alias criterion are exactly the distinction between preserving physical transfer and finding a compatible marked Gram. This counterexample preserves the boundary modulus by root reflection but fails every allowable symmetric alias, so the missing condition is genuinely extra.
