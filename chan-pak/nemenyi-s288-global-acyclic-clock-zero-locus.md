# S288 — the full nonlinear unit locus of an acyclic-port chart is a finite affine union

Source [S288 coupled-clock theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md) classifies any prescribed affine ray in an acyclic-port tensor, leaving arbitrary nonlinear loci open. There is in fact a global structural classification for exactly that fixed finite exponential framework, via the classical finite-rank S-unit theorem. This is a qualitative finite-union theorem, NOT an effective universal method to find every exceptional coset or a Chan–Pak solution.

Let m=(m_1,...,m_d) have positive integer coordinates, the transitive lengths of an acyclic variable-port chart. The inherited finite skeleton law gives

    delta(m)-1 = sum_{alpha in I} c_alpha prod_i alpha_i^(m_i),

where I is a finite set of distinct positive integer base vectors and coefficients are nonzero rationals (combine collisions and incorporate the constant -1). If the expression is identically zero the whole orthant is allowed.

**Theorem.** Otherwise its entire unit locus is the intersection of the positive orthant with a finite union of affine rational subspaces, on integral points. More precisely each nonempty component is m0+K, where K is a saturated subgroup of Z^d cut out by finitely many homogeneous integral linear equations; all lattice points in that coset satisfy the exact physical unit equation. Thus genuinely curved infinite unit loci cannot occur in a fixed finite acyclic-port exponential chart, although one may select a nonlinear subfamily inside a positive-dimensional affine component.

Proof. For any zero sum at m, partition I into inclusion-minimal zero-sum blocks: choose a minimal vanishing subset, remove it, and repeat. Each block has at least two terms. For each fixed block J choose a designated alpha0. After dividing by its nonzero term, its equation has the form

    sum_{alpha in J minus alpha0}
      (-c_alpha/c_alpha0) prod_i (alpha_i/alpha0_i)^(m_i) = 1.

By minimality no nonempty proper subsum on the left vanishes. The vector of multiplicative ratios lies in the image Gamma_J of Z^d under the indicated monomial homomorphism into (Q*)^(|J|-1). This is a finitely generated multiplicative group of rank <=d. The theorem of Evertse, Schlickewei and Schmidt, *Linear equations in variables which lie in a multiplicative group*, Annals of Mathematics 155 (2002), 807–836 ([primary source](https://annals.math.princeton.edu/2002/155-3/p04), [arXiv version](https://arxiv.org/abs/math/0409604)), implies that there are only finitely many such nondegenerate ratio vectors. For a two-term block this also follows directly from its single linear equation.

For each of the finitely many partitions and each choice of the finite ratio vectors for its blocks, the preimage is either empty or the translate of the common kernel of those monomial homomorphisms. On taking the ordinary prime valuations, the equations are literally
    sum_i (v_p(alpha_i)-v_p(alpha0_i)) m_i = v_p(selected ratio)
for all primes dividing the finitely many bases (ratios in the group have no other primes). All bases and ratios are positive, so equality of these valuations is equality of the numbers. Thus the preimage is a rational affine flat's integral lattice points; its kernel is saturated because the target valuation groups are torsion-free. Every point of the preimage makes all block sums vanish, so it consists entirely of exact solutions; conversely every solution has been included. Intersect with m_i>=1. QED.

**Consequences.**
- Infinite unit locus iff there exists an exact positive basepoint and a nonzero nonnegative integral direction carrying a whole unit ray. The forward direction follows from the finite union and Dickson's lemma on the positive integer orthant: an infinite coset contains two distinct coordinatewise comparable points, whose difference lies in its kernel. The converse is immediate. The archive's ray test therefore detects the form of every possible infinite escape, although not necessarily the starting basepoint.
- The number of affine components has a uniform bound depending only on the number of monomial terms and d: multiply the finite-rank S-unit nondegenerate solution bounds blockwise and sum over set partitions. This does not locate those components; an upper bound on their number is not an effective enumeration or height bound.
- A computable necessary condition for an infinite unit locus is that some partition into blocks of size >=2 has a common valuation kernel containing a nonzero nonnegative vector. If all such rational cones are trivial, the actual unit locus is finite even if no exceptional solutions have yet been found. Conversely an available kernel alone is not sufficient, because its ratio coset might never satisfy the coefficient sums.
- The synchronized two-port gate delta-1=2^a-2^b has only one minimal block, ratio 1, so the exact affine locus a=b is recovered. A three-term 2^a+2^b-2^c=0 gives a=b,c=a+1 by valuations; this is a shifted affine component, not a ray from the origin.

Scope: acyclicity of the variable modules is what yields finitely many ordinary exponential bases (bounded run visits). Cyclic variable ports, arbitrary nontransitive module profiles and changing exterior cores are not covered. The S-unit theorem is a classical external input, not a new proof of the subspace theorem or a claim to have solved effective S-unit equations. This classification also does not supply geometrically compatible exterior operations. Each lattice point still needs the original fixed physical template, which is available in the actual acyclic chart.

Roots: old Collatz S-unit register, THM3703 Apéry finite residue module, and the 2/13 paired-prime digit sidecar. Unlike merely checking many lengths modulo primes, minimal vanishing subsums keep the absolute equality and classify arbitrary nonlinear paths through the allowed clock set. This is a wider structural theorem than the finite affine-ray criterion, not a universal prime-boundary transfer.


## Forward archival reconciliation
S289's later [torus proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session289_joint_births_20261112/torus/PROOF.md) already applies Laurent's torus theorem to obtain the same finite-union structure and further rational growth consequences. The direct S-unit block proof here is an alternative, with a coefficient/term/rank-dependent bound on the number of cosets and a Dickson ray criterion. No novelty over that later archival theorem is claimed.
