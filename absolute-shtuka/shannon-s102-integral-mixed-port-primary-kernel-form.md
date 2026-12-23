# S102: integral mixed-port Smith formula at every primary depth

Source [S102 signed tournament classification](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029), especially [parity interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md). This supplies the integral primary-level interface beyond the source's scalar Pfaffian/field response; it does not prove a global absolute shtuka or tournament classification.

Let A and D be arbitrary integral alternating matrices (A may be singular or odd-sized); let U be the prescribed n×m integer mixed-port matrix. Glue

    K = [ A     U ]
        [−U^T   D ].

Fix R=Z/p^s for any prime, including 2. Define H=ker(A:R^n→R^n), and let

    L = { z∈R^m : Uz∈im A }.
    J = U^T H ⊂ R^m.

For z∈L, choose any x_z with A x_z=−Uz. Define an alternating R-valued form on the possibly nonfree finite module L by

    B_L(w,z)=w^T (D z−U^T x_z).

**Theorem (complete kernel count).** The induced form is well-defined and

    |ker K mod p^s| = (|H|/|J|) · |rad B_L|
                   = |H|·|L|·|rad B_L| / p^(sm).

This determines the entire p-primary Smith spectrum of K, not merely its determinant or rank over F_p. If K is nonsingular, its finite discriminant pairing is therefore determined up to alternating isometry by the complete depth counts. If singular, it also reads the free corank via the eventual increments.

## Proof

The standard finite-ring pairing on R^n is perfect, and (ker A)^⊥=im A^T=im A: inclusion follows by transposing, equality by counting. For any z∈R^m,

    z annihilates U^T H  iff  Uz annihilates H  iff  Uz∈im A.

Hence J^⊥=L and J=L^⊥ by perfect duality. Different choices of x_z differ by h∈H, so B_L changes by w^T U^T h=0 for w∈L. Although the separate lifts need not be chosen linearly, the difference of a lift of z+z' and the sum of the lifts is in H, so the induced map and B_L are bilinear. Alternation follows from skewness and zero diagonal: substituting U w=−A x_w gives w^TU^T x_z=x_w^T A x_z. Thus B_L(w,z)=w^TDz−x_w^TAx_z is alternating, even in characteristic two.

A kernel vector (x,z) of K must have z∈L, x=x_z+h. The second block equation is solvable for h∈H precisely when D z−U^T x_z∈J=L^⊥, which is precisely z∈rad B_L. Whenever solvable, the number of h is the kernel cardinality of U^T:H→J, namely |H|/|J|. Summing over the radical proves the formula. The second expression is the annihilator cardinality identity |J||L|=p^(sm). Smith exponents a_i give log_p kernel count Σ_i min(s,a_i) with a_i=∞ for zero factors, so successive differences reconstruct their complete list.

## Consequences and exact operation dictionary

1. If A is invertible modulo p^s, H=0 as a module (cardinality 1), L=R^m, and B_L is the usual Schur port form D+U^T A^−1 U. The source's field response is recovered exactly. At bad primes merely reducing a rational Schur complement loses the port obstruction L and the changing lift fibers.
2. If U is zero, L=R^m, J=0, B_L=D, giving the direct product of kernel counts.
3. Choose A to be a block-diagonal collection of previously marked interiors: the same formula supplies the exact integral join of any number of overlaps with prescribed common ports. It is a finite local reconstruction rule; it does not assert that forgetting the ordered port maps gives a closed associative compression at every depth.
4. Source [S96 scalar copy-join profile](https://github.com/eliottcassidy2000/each-problem/commit/0343a623340e126d1741491feecb4d9bb2456494) is a specialized rank-one coupling with closed formula for the port order profile. The present rule handles arbitrary rank without assuming independent slots.

## Three distinct archived lenses

* [Signed modular grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/grammar/RESULT.md): keep the chosen negative branch, not merely the order of its stabilizer. Here L is the set of legal actual receiver coordinates, rather than all ports.
* [Native switching sign grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/metagraph/SIGN_GRAMMAR.md): three independent local parity checks separate blue from black, not a fictitious Fano action. J=L^⊥ is the analogous exact annihilator relation for the integral mixed port.
* [Signed-cut switching classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/switching/SIGNED_CUTS_AND_SIMPLE_SYMMETRY.md): a rooted normalization changes which interface coordinates are physically marked; a kernel count does not certify arbitrary native lift data.
* Euclid's recent local complement-line H¹ obstruction also distinguishes pairwise compatibility from global lifts. Here the finite-level obstruction is completely computed as the radical of the induced mixed form, not claimed to be the same topological cohomology class.

Next: characterize compatibility of the modules L_s and induced forms B_{L_s} across changes of chart and p-power depth, including the extra information required for exact global descent. The present count alone is not an absolute shtuka construction.
