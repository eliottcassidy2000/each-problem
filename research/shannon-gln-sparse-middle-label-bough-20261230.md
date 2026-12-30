# Sparse middle-label bough compression (2026-12-30)
Status: mathematical strengthening of the displayed source lemmas, not a compiled Lean patch.

Source pass: [Moves](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Moves.lean), [PlaneTreesDigits](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlaneTreesDigits.lean), [Stage](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Stage.lean), [SpanningTreeTour](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/SpanningTreeTour.lean); [PlanarNetworks](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlanarNetworks.lean) revisited.

## Theorem
In IsConstraintNetwork.tree replace m^4 <= 2^n by m <= 2^n, with every other hypothesis and the displayed Expanded conclusion unchanged. In particular n=ceil(log2 m), including n=0 at m=1.

Proof: the sole use of card(beta)^2 <= 2^n in Bough.node is its scalar bound. For fixed s, if at most 2^n pairs (a,a') have t(a,a',s)>0, restrict the sum to those pairs. Each summand is <= 2^(b+b') because t<=1. Consequently the same bound 2^(n+b+b') holds, in all four cases (both constant, left constant, right constant, both Branch). The downstream construction is unchanged.

In Flat.bough the type beta is Fin m × Fin m. For fixed s=(s1,s2) the condition is a'=(a2,s2), a1=s1, and rel i j s1 s2. Therefore either zero terms survive or exactly m (one for each middle label a2). The induction still gives b'+n=d(b+n); the hB inequality is unchanged. Finally the cap sums over m² states, costing at most 2n bits, not n. For d=p+1 the identity b'+b+2n=(p+2)(b+n) proves the original Bough.cap bound directly. Thus Tree.digits delivers the same number of terms ((p+2)(b+n)+1)^ell and exponent cap (p+2)(b+n)ell, with the improved n.

The bound on the middle-label merge is sharp for m=2^n when all input weights are at their caps and the endpoint relation is true. It cannot be reduced purely by counting the pair-state alphabet. This is an exact named-interface contraction, not a bound on moving wiring or on arbitrary dense tensors.

## Open next interfaces
Moves substitutes a named crossing by a functional on its four marked endpoints; its use of full alphabets differs from the literal middle-label matching above. Division.Stage tracks colour-class rank and links; SpanningTreeTour provides named spanning-tree traversal. Neither is a replacement for the sparse support hypothesis. Further reductions require a literal interface support bound, not just a smaller number of abstract labels.

Related archive ideas: [tile diagonals](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [exact independence loci](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [row and column recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md). The recent Klein quarter-fold parity endpoint read is analogous: actual named matches preserve information discarded by a scalar capacity count.
