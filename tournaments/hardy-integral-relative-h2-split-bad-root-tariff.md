# Integral relative H2 splits off exactly the bad-root class

Source [Opus S50](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df) separates H1 cocycle restriction, bad roots, and the still unresolved H2 proof. Use the [integral H1 classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md) (H1 is 0 or Z) together with the [elementary relative H1 shore criterion](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c). The following is a precise integral replacement for a dimension-only induction.

Let T'=T-v and call v bad iff H1(T)=0 and H1(T')=Z. Then

    H2(T,T';Z) ≅ coker(H2(T';Z)→H2(T;Z)) ⊕ Z^[v bad].

The direct-sum description is noncanonical when the extra factor occurs; its quotient onto the bad factor is the canonical connecting map. It requires no hypothesis that any absolute H2 vanishes.

### First, the H1 images

If H1(T)=Z, the LES ending at H0 gives a surjection H1(T)→H1(T,T'). The latter is Z exactly at a cyclic apex v and otherwise zero. In the apex case the deletion is the ordinal join of two nonempty tournaments, so H1(T')=0 by the augmented tensor decomposition in [S49](https://github.com/eliottcassidy2000/each-problem/commit/1d456ee9937bf3bf1f68f14e0c1b2b1e5dbd30e2). In the other case exactness gives H1(T')→H1(T) surjective, hence an integral isomorphism since the source is either 0 or Z. This proves that **on every positive-H1 parent, any positive deletion survives primitively**, and the only zero deletions are cyclic-apex singleton roots. (The proof uses the absolute H1 classification but does not need a classification of positive deletion cards.) If H1(T)=0, every positive deletion map is zero and its kernel is Z.

### Now split the relative H2

The LES identifies a natural short exact sequence
0→coker i_2→H2(T,T')→ker i_1→0.
By the first step, ker i_1 is either zero or Z according to the bad-root indicator. A free rank-one quotient splits over Z. Concretely in the bad case choose any primitive integral cycle z in T' representing its H1 class. Since H1(T)=0 integrally there exists w∈Ω2(T) with ∂w=z. Then w is a relative cycle and its relative class maps to [z] under the connecting homomorphism. This is a primitive direct summand, independent of the chosen fill modulo the absolute cokernel. Any integral torsion in the relative H2 is therefore in the absolute H2 inclusion cokernel, never in the bad-root term.

Over any field for which the H1 classification holds, summing ranks over roots gives

    Σ_v dim H2(T,T-v) =
      n dim H2(T) − Σ_v rank[H2(T-v)→H2(T)] + #bad(T).

For a minimal counterexample to H2 vanishing in a fixed coefficient field, *all child H2 vanish*, so the equation becomes exactly n·dim H2(T)+#bad. An all-order estimate of #bad≤3 does **not** itself bound the left side; a counterexample would raise the whole bank by an equal positive offset. The right goal is a uniform upper bound on the actual relative ranks or a direct proof that the absolute cokernel vanishes for one root. Nor may equality of Betti counts stand in for an inclusion map.

### Consequence for the recent finite census

The [relative H2 computation through n=6](https://github.com/eliottcassidy2000/each-problem/commit/c57fe951686b4a4a0639bb71ea7da0a53b7a790b) had fixed-root nonzero counts 4,168,5888; under the independently verified absolute low-order vanishing, these are exactly the bad-root counts. The general integral splitting explains why the one-class relative failures belong to a degree-one obstruction, rather than an absolute degree-two obstruction.

Compare [Littlewood's marked harmonic-restriction rank](https://github.com/eliottcassidy2000/each-problem/commit/6efd1686629e0dbbe5b52e39796b12766fefcb10). That uses actual normalized cochains and may have nontrivial Smith indices even when ordinary inclusion maps are primitive; the exact-sequence splitting concerns homology, not its harmonic pairing. This resolves the positive-parent H1 map question, not unrestricted absolute H2.
