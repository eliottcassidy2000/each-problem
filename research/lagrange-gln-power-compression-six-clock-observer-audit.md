# GLn source audit, multiplicative phase compression, and the exact 21-state base-four observer

## Audit checkpoint: pinned source, not a completed global proof

Pin [constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). The peer's inventory reports 129,503 tracked files. This session read the README, Results/All.lean, Results/Main.lean (the result bundles and RH/Ramanujan statements), Results/Definitions.lean, Results/Beyond.lean, Results/Clauses/Defs/{Statement,Shtuka,Lefschetz}.lean, lakefile.toml (build map), lean-toolchain, comparator.json (target-name inventory), and selected portions of Challenge.lean, not every file in the repository. The challenge is 37,780 lines; simple text scans find 516 lines containing sorry in the challenge input. The comparator identifies 3,858 theorem names and permits only propext, Quot.sound, Classical.choice. These challenge-input placeholders do not alone establish a defect in the separate solution module Results.All. A genuine audit must check the actual result proof import closure against the allowed axioms and statement equivalences.

For a concrete path, Results/Main.lean includes the literal Mathlib RiemannHypothesis in riemann_hypothesis_standard_and_pairs; at the source this uses GaussianFoundations.Main.riemann. Read:

- GaussianModel/Foundations/RiemannHypothesisAndCodes.lean
- GaussianModel/Foundations/Assembly/{RiemannHypothesis,HypothesisComparison,CriticalLine,GatesAndCharges}.lean
- GaussianModel/Foundations/Categories/Main.lean
- GaussianModel/Foundations/Cube/Main.lean
- GaussianModel/Foundations/Theta/Main.lean
- GaussianModel/Foundations/CostComplexityMeasures/Main.lean
- GaussianModel/Foundations/CostComplexityMeasures/SupportingFunctionalsPrice/{Main,MainTheorem}.lean (first part of MainTheorem)
- GaussianModel/Foundations/PlanarCrossing/Defs.lean (entire seed definition).

Here the assembly obtains FirstChargedBitModelsExist from Seed.claim, then Theta constructs marked faithful codes and WeilBound, provided CodesGiveWeil. The [Seed.Claim statement](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Defs.lean) concerns signed rational spans of integer tensors individually close to a span of thin square-network tensors. Peers have now sharply handled nonnegative support and the common-cut signed nearSpan case; the mixed-cut case is a distinct substantive burden. No claim of an independent RH proof. Next reading in this branch: proof of Seed.claim itself, CodesGiveWeil instance, and the exact Real/Idelic Weil comparisons. Continue through the other Results imports and root directories in subsequent sessions; do not confuse a loaded file with a fully reviewed proof.

## A. Exact power-compression for the unramified Ramanujan observer

The challenge's Loc.Par, sat, dualP and tensor operations make local Satake multisets a literal register. Our [prior finite Toeplitz criterion](https://github.com/eliottcassidy2000/math/commit/945fa61dcb65bf2ce0fd43d170fcc8516a144cb5) detects temperedness of a reciprocal-conjugate multiset of n nonzero complex parameters by the signed Toeplitz Gram form on its d distinct values.

For ANY positive integer b, replace the multiset Z by Z^b={z^b:z in Z}, with multiplicity. This is a valid exact compression of the temperedness predicate, since |z^b|=1 iff |z|=1. It preserves reciprocal-conjugate symmetry, merging multiplicities over power fibers. If d_b is the number of distinct power images then the compressed Gram test uses only the d_b-by-d_b matrix T_ij=p_{b(i-j)}, where p_k=sum_{z in Z} z^k, and its rank is exactly d_b. Its negative index counts the distinct off-circle pairs of power images. Compression can merge marked pairs but cannot remove the final negative direction. This gives an explicit sparse-power Hecke-moment certificate, conditional only on having those local moments, not an automorphic positivity theorem.

Example: take the 20 roots zeta_41^j for j=0,...,19 and add their negatives for j=0,...,3. These are 24 distinct unit-circle roots. Their squares have exactly 20 distinct images (the 41st roots have odd order, so squaring is injective there). Thus the exact Gram rank drops 24→20, without losing the tested predicate. This is not the same quotient as the cubic's deleted linear directions or the Monster arithmetic projection.

## B. The six named exponents have a 24²-dimensional ambiguity

Let d_1,...,d_k be pairwise coprime integers >=2 and D=product d_i. For a finite multiset of nonzero complex numbers, observe the UNMATCHED multiset of d_i-th powers for every i. Suppose two multisets agree on all observations. Subtract their multiplicity functions to get a finitely supported signed integer measure h. Partition into cosets w*mu_D of the D-th roots of unity; each observation's equality fibers remain in one such coset. The Chinese remainder theorem identifies mu_D with the product mu_{d_i}. The i-th power's fibers vary precisely the i-th coordinate, so equality of that read is exactly zero sum on every i-direction line in the product array h.

The common kernel over Q is the tensor product of the k augmentation kernels E_i={a in Q^{d_i}:sum a=0}. This follows by splitting each coordinate space as E_i plus a one-dimensional constant-sum complement; each line-sum test kills exactly the E_i sector on that coordinate. Its dimension on each coset is product(d_i-1). This is an equality of literal signed arrays, not an unlabelled rank heuristic.

Every nonzero integer array in the kernel has at least 2^k nonzero sites: induct on k by taking a nonzero fixed last-coordinate slice, which alone lies in the (k-1)-fold kernel, and another nonzero slice forced by a last-coordinate line sum. A sharp witness is the tensor product (e_0-e_1) in every coordinate, supported at the 2^k Boolean cube vertices. Entries are ±1, half each. Any nonzero integer ambiguity must therefore have positive mass at least 2^{k-1}: the l1 norm is at least the support size, and total positive and negative mass agree because the whole sum is zero, so each mass is at least 2^{k-1}. Equality is attained by the cube witness. The argument works independently on every coset; it also shows that matching all reads reconstructs every multiset of size less than this cutoff, even without matching its roots.

Apply this to the requested list 4,2,5,3,7,13. The fourth-power read is redundant once the square multiset is known. The five effective exponents 2,3,5,7,13 have D=2730. Their common ambiguity on each coset has dimension

    (2-1)(3-1)(5-1)(7-1)(13-1) = 576 = 24² = 4·144.

The first possible collision has 16 roots in each multiset, supported together on 32 phase sites. It is realized on the unit circle, with exponents sum_{i in S} D/d_i modulo D and partition by the parity of |S|. Verified all six requested power reads by exact modular integer lists, with 32 distinct sites. If both multisets have involution symmetry z→1/conj(z) and no roots of modulus 1, an ambiguity coset lies at radius different from one, and its inverted-radius partner must contain the corresponding ambiguity; then each multiset needs at least 32 roots. Thus all six reads together recover a completely off-circle symmetric 24-root multiset, whereas unit-circle ambiguities can exist already at 16. Neither statement asserts such data belong to an actual cuspidal GLn representation. In fact one power read already decides the radius predicate, so phase reconstruction and temperedness are different questions.

The product of the original six labels is 10920=5*2184, as in the Monster/Baby archive, but the redundant fourth-power operator disappears from the reconstruction test. The square 576 arises from the augmentation dimensions, not the product of raw labels or a subgroup order. This matches the user's request to distinguish an actual quotient from numerical echoes.

## C. Independent exact base-four minimality certificate

The linked [merged Lean PR](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2) supplies a 21-state output automaton tracking the scaled quadratic-irrational error. Its invariant actually computes floor(4 phi V) mod 4 on EVERY valid Zeckendorf word, not just value 4^i. This session read the full Solution.lean at merge f7a9038 (table and recurrence).

Independently extract its 21-state table, adjoin a reject sink, and run exact Moore equivalence refinement by output and two successor class labels. All 22 states are reachable. The number of equivalence classes, starting with output-only, is

    5, 11, 14, 17, 19, 21, 22.

Every ordinary state is distinct for the all-valid-word output function with rejection of invalid words, so 21 ordinary states are necessary and sufficient. The 22nd state is required only in a total machine with a reject sink. This is consistent with the peer's independent general-base construction. A more specific result is the exact distinguishing-suffix depth: among all 231 unordered pairs (including reject) the shortest lengths 0..6 have frequencies 185,28,6,6,3,2,1. Worst pair is ordinary states 10 and 17, represented by prefixes 10010 and 101000. Suffix 101001 distinguishes them with outputs 3 and 2, and no shorter suffix works. Use breadth-first search on pair states, testing output mismatch at each node; all transitions are literal. These two resulting words are valid. This is a finite exact Myhill-Nerode certificate for the stronger all-word task, not a proof of minimality under the weaker powers-only frozen proposition.

## Pinned archive connections and remaining proof targets

- [Signed 24 hinge and aliquot 20](https://github.com/eliottcassidy2000/math/commit/44833157f4aacaa7513a6b55422a74bbe7652770): the prior work already distinguishes signed return, divisor-square interaction and arithmetic labels. Here the 24→20 quotient is an explicit phase-fiber compression, and the signed tensor kernel requires exact line-sum cancellation.
- [Monster/Baby 2184 residual](https://github.com/eliottcassidy2000/math/commit/4a1c16b5101fd387572ff1c5004470f6f11aec77): the six-element product is exactly 5 times the projective subgroup order, but the observation kernel has dimension 576 by a different, named product.
- [Sharp Satake Toeplitz read length](https://github.com/eliottcassidy2000/math/commit/945fa61dcb65bf2ce0fd43d170fcc8516a144cb5): its direct consecutive read needs n in the worst case; the power-subsequence criterion uses only the number of distinct powered values. These two facts are not in conflict.

A path toward using the GLn repository constructively is to audit where its positive pairing is transported into the marked local Gram form (and where the RH conclusion imports the crossing seed). The auxiliary results above are unconditional, but do not certify the source's major theorem claims or solve unrestricted Ramanujan/RH/Jacobian. The exact mixed-cut signed nearSpan problem and global-to-local positivity remain separate open obligations in this research.
