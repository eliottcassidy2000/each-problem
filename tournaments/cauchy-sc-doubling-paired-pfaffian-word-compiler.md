# SC doubling: exact marked Pfaffian transfer, paired-word compiler and failure of Hamilton monotonicity

Transfer 1500 from [Oracle May 15 S2](https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45aa8d370). The source's universal score theorem is correct; the eigenvalue and converse claims have the stronger corrected [reciprocal unimodular lift](https://github.com/eliottcassidy2000/each-problem/commit/8936623c9f2dce1a10472dda708c0b0f9e550fa5). We address its remaining actual Hamilton dependence and the marked determinant structure.

For a base tournament T on n sites with skew S, let B(T) be its SC doubling: same lanes follow T, opposite lanes follow its converse, with i₀→i₁. Its lane-ordered skew matrix is K=[[S,I−S],[-I−S,S]].

## A. Every principal deletion has an exact Smith and Pfaffian read

Given a subset U of physical sites of B(T), let F be base labels for which both lanes occur in U, and J labels for which exactly one lane occurs. Then the skew matrix K[U] is integrally congruent to
   J₂^⊕|F| ⊕ E S[J] E,    J₂=[[0,1],[-1,0]],
where E is the diagonal matrix of the chosen single-lane signs (−1 for lane 1). In particular the Smith factors are those of S[J] plus 2|F| unit factors. Every even principal Pfaffian has absolute value |Pf(S[J])| (empty Pfaffian 1), independently of the chosen singleton lane. No assertion is made about the sign in an unmarked linear ordering.

Proof: place one full pair first. The row block of contacts from this pair to every other remaining site is a scalar multiple of (1,−1), since switching only that pair's lane negates its external skew entry. Call the resulting 2×N matrix C=(1,−1)^T w. The pair's own block is J₂. Integral block Gaussian congruence (off-diagonal multiplier J₂⁻¹C is integral) removes it, changing the residual skew block by Cᵀ J₂⁻¹ C=0, since vᵀ J₂⁻¹v=0. Thus all other entries remain exactly as before. Peel all full pairs. The remaining signed singleton entries are E S[J] E, proving the statement. This is the named-pair version of the determinant reciprocity, not just its univariate characteristic polynomial.

For independent variables x_(i,0),x_(i,1), principal-minor expansion gives the explicit marked identity
   det(I+K diag(x)) =
   Σ_{J⊆[n]} det(S[J]) · ∏_{i∈J}(x_(i,0)+x_(i,1)) · ∏_{i∉J}(1+x_(i,0)x_(i,1)).
The full pair, absent pair, and singleton choices are distinct named states. This specializes to the earlier reciprocal spectral identity, but also retains every paired deletion and its actual integral factors.

## B. Exact repeated-label word compiler for H, including switching

A Hamilton path in B(T) projects to a word w of length 2n in which each base label occurs twice. Denote by z₀=0 and z_t the parity prefix on word positions: across consecutive distinct labels a,b add 0 if a→b in T, add 1 otherwise; across two equal consecutive labels add 1. For any initial lane bit x, the lane on position t is x XOR z_t, forced by the interpair arcs or by the need to change lanes on an internal edge. A word admits any lift iff
   z_(first occurrence of a) XOR z_(second occurrence of a)=1 for every a,
and the pins below agree. Let R be labels occurring consecutively; z_a denotes the prefix at the first position of that adjacent pair.

- R empty: exactly two lifts, one per initial lane.
- R nonempty: exactly one lift iff all z_a, a∈R, agree (the internal edge must start at lane 0); otherwise no lifts.

Every valid lift is an actual Hamilton order of all 2n vertices, so summing these weights gives H(B(T)). This uses no independence approximation. It explicitly reads cross-lane constraints that a coarse odd-cycle intersection polynomial loses.

More generally switch the base by a bit bank δ on its labels (reverse a pair when exactly one label's bit is changed). On every word the prefix transforms as z_t→z_t XOR δ_(w₀) XOR δ_(w_t), by telescoping, including equal consecutive labels. Thus the paired-occurrence validity is invariant even though the internal pins need not be. A valid word with r=|R|≥1 contributes the indicator that (z_a XOR δ_a) is constant on R; the initial global offset cancels. Its exact Walsh polynomial in the signs ε_a=(−1)^δ_a is
   2^(1−r) Σ_{J⊆R, |J| even} ∏_{a∈J} [(−1)^z_a ε_a].
A valid word with R empty contributes 2. The switch-averaged H therefore has explicit weight 2^(1−r) for a word with r≥1, or 2 if no adjacent pair. This is a literal expression in the marked base contacts, not a statement that H of the double is switching-invariant. Indeed the matched determinant polynomial above *is* invariant under base switching, yet H need not be. Do not confuse the reciprocal Pfaffian observer with the repeated-label observer.

## C. Two exact small counterexamples to the archive's scalar claims

Number vertices 0,...,4; encode a tournament by the five row masks with bit j in row i indicating i→j.
- T=(4,1,2,7,15) and U=(10,0,3,6,15) each have exactly one directed triangle and no directed 5-cycle. Consequently their **entire** odd-cycle conflict independence polynomial is 1+x (no two disjoint odd cycles fit on five vertices), and H(T)=H(U)=3. But H(B(T))=14,961 and H(B(U))=14,973. Hence H(B(T)) cannot be a function even of the full unmarked independence polynomial, not just its value at 2.
- V=(24,1,3,6,14) has H=11, H(B(V))=15,461; W=(18,8,3,5,14) has H=13, H(B(W))=15,305. Thus strict Hamilton ordering can reverse under SC doubling already at n=5. This directly refutes HYP-SC-1 even with strict, rather than equal, Hamilton counts.

A complete independent isomorphism census at orders 3,4,5 reproduces the archive's much smaller concentration band but disproves its tentative order claim. The paired-word compiler above was verified against ordinary subset DP on every one of the 18 base isomorphism types at these orders and every base-switch bit bank: 464 exact switched-board checks, 189,694 valid paired-prefix words (for the original representatives). The integer results on the four displayed boards can be reproduced with the simple recurrence in [the previous doubling counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8bd0e49de02d50b4707be80bef233c37b221415a), using B rather than the lex double.

Three archive lenses: [named square matrix halves](https://github.com/eliottcassidy2000/math/commit/4ccf6bedd07d8657238a94e1825db3be44105cca) retains the paired determinant pivot; [literal cross-fold seam](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retains internal lane pinning; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) distinguishes the named principal determinant from an unmarked cycle statistic. Euclid's [marked conference Pfaffian theorem](https://github.com/eliottcassidy2000/each-problem/commit/4123dd59dcb7ac5cf9544f374bf9e1953763acef) is closely analogous, but here the physical unit pair eliminates with no Schur correction, and the Hamilton compiler still needs the lane pins. No scalar extremal or Chan–Pak resolution follows.

An explicit separation even with the **entire named principal-minor register fixed**: base A=(0,1,3,7,15) is transitive; switching just base vertex 2 yields A′=(4,5,24,3,11). Every marked principal determinant and every induced Smith list of their doubles agrees by Part A (base switching is diagonal integral congruence on each singleton set). Yet H(B(A))=14,937 and H(B(A′))=15,461, exact gap 524. This is stronger than a collision of unmarked spectra: even the complete marked principal-minor/Smith deck cannot recover the doubled Hamilton count.
