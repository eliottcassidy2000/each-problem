# S38 addendum: regular GLMY carousel rigidity and deletion-born odd homology

2026-12-24. Addendum to [Opus S38 transfer](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712); no new chronological session is counted. The prior comparison argument proved H2=0 when H1 is nonzero and killed the higher simplicial image. The following gives the missing integral statement for **ordinary regular GLMY path homology**, allowing nonconsecutive repetitions. It does not settle the archived distinct-vertex convention.

## 1. General substitution homotopy criterion

Let B be a finite loopless digraph, and T=B[T_i] a substitution with arbitrary nonempty digraph fibers, with uniform complete cross-arcs for each edge of B. A digraph map permits collapsing an edge to a vertex. Suppose B has a digraph endomorphism s with i→s(i) an arc at every site i. Choose a representative a_i of each fiber, section j:B→T and projection r:T→B. Then rj=id_B. Set f=jsr. If x lies in fiber i, we have pointwise arrows
    x → f(x),     jr(x) → f(x).
The maps id_T, jr and f are all digraph maps. Thus id_T→f←jr gives an actual two-stage chain homotopy, integral, on regular Ω. In particular r and j give inverse homology isomorphisms in every degree.

For completeness, a pointwise arrow g→h between digraph maps gives the ordinary signed prism
    P(v_0…v_p)=Σ_(a=0)^p (−1)^a (g(v_0)…g(v_a) h(v_a)…h(v_p)),
with the usual convention that adjacent equal sites are discarded in the regular chain quotient. The horizontal segments and one vertical arrow are allowed. The ambient boundary telescopes to ∂P+P∂=h_*-g_*; applied to Ω chains this equation shows that the boundary of P is allowed as well. The formula only requires regular paths; a nonconsecutive repeated image can violate the older distinct-vertex rule.

This criterion applies in particular to every finite Cayley digraph of an abelian group with a nonzero permitted step: translation by that step supplies s. For any carousel C_(2k+1), take the unit step. Thus arbitrary unequal or internally cyclic fibers have exactly the regular path homology of the bare carousel, not their simplicial substitution homology. The criterion is sufficient, not a classification of all bases with substitution rigidity.

## 2. Integral bare-carousel calculation via a cyclic lift

More generally let B have sites Z/n and steps {1,…,k}, n>2k. The [earlier carousel field calculation and winding read](https://github.com/eliottcassidy2000/each-problem/commit/b5c93df0e4fff3fe3ae0e35a609a09a51ea04330) cites [Tang–Yau, Theorem 3.15](https://arxiv.org/html/2602.04140v2#Thmtheorem3.15) for the interval-step homotopy over fields; the integer result can be seen directly with the same geometric lift, cf. [Tang–Yau §4](https://arxiv.org/html/2602.04140v2#S4).

Lift the allowed words to the digraph D on Z with forward steps 1,…,k. Deck translation τ shifts by n. Every allowed regular word downstairs has a unique lift after its initial integer is fixed. A forbidden face only arises from merging two adjacent steps to s+t∈[k+1,2k] (first and last deletions always stay allowed), and every such merged step is strictly below n. In particular a forbidden word and its incidence signs lift uniquely from its first vertex. All forbidden-cancellation equations split by the root and have identical integral blocks upstairs and downstairs. The finite-support upstairs Ω groups are direct sums of the respective rooted groups over lifts of root sites, so
    0 → Ω(D;Z) --(τ−1)→ Ω(D;Z) → Ω(B;Z) → 0
is exact degree by degree. The first map is injective because a nonzero finitely supported element cannot be periodic; quotient by the shift identifies exactly the rooted copies. The boundary commutes with τ, though allowed first-face deletion changes the root.

Every finite induced interval in D folds to a point using the terminal-site fold L↦L−1 and the identity elsewhere. This is a digraph map: any edge into L either collapses or becomes a shorter permitted step. There is a pointwise arrow from the fold to the identity at L, with equality elsewhere. The regular prism applies also with pointwise equality, so this gives a homotopy equivalence to the shorter interval. Every cycle has finite support in some such interval; hence H0(D)=Z, all higher integral groups vanish. The long exact sequence gives H0(B)=H1(B)=Z and H_j(B)=0 for every j≥2. The connecting map is winding: the unit-step n-cycle lifts with boundary τ(v)−v and hence maps to the generator of H0(D). No field-to-integer inference or torsion omission is needed.

By the [Hardy/Cauchy H1 classification for transitive complexes](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/cauchy-crypto008-carousel-integral-higher-homology.md) and S38 natural degree-one comparison, every tournament with H1(Ω)=Z is a carousel substitution. Combining the two preceding lemmas settles the old H1/H3 mutual-exclusion statement for ordinary regular GLMY, more strongly:
    H1(Ω(T);Z)=Z ⇒ H_j(Ω(T);Z)=0 for every j≥2.
This is NOT universal H2=0 for tournaments with H1=0; not the archived distinct-vertex version; and not a claim that all positive groups of any tournament have rank at most one.

## 3. Deletions can create a new higher group, not retain the old class

For a vertex-deletion card of a carousel substitution, if the occupied outer support is cyclic, S38's live-triangle criterion implies H1=Z and hence by the above theorem its higher regular path homology vanishes. Otherwise occupied slots are transitive: the card is an ordinal join of s nonempty residual child digraphs.

The [GLMY join formula](https://arxiv.org/abs/1207.2834) is integral for these complexes. An allowed word has a unique decomposition into ordered runs in the occupied fibers (each run possibly empty in augmented degree −1). Forbidden faces are internal to one run: a cross-fiber shortcut is always allowed. Contributions to a forbidden row can only arise by inserting the middle vertex of its illegal same-fiber jump into that same fiber. Thus the tensor factors have independent forbidden constraints, and the joint kernel is precisely the tensor of the Ω kernels; over Z each kernel is a split sublattice since the image of the constraint map is free. The resulting augmented chain differential is that of the shifted tensor product, with its ordinary Koszul signs. Nonempty fiber tournaments are connected. Over Z the Künneth tensor and Tor terms consequently have first possible reduced degree at least 2s−1. At s=2, H3 is the tensor of the two H1 groups; at s≥3, H3=0. The s=1 card simply has the homology of its remaining fiber.

In the uniform family C_(2k+1)[C3,…,C3], each retained triangle is either intact (its path homology is a circle) or a transitive nonempty proper subset (contractible). A transitive occupied support of s slots has nonzero reduced integral homology iff all its retained triangles are whole. In that case the only nonzero reduced group is Z in degree 2s−1. The exact number of such cards is
    (2k+1) binom(k,s−1),   1≤s≤k+1,
at deletion size 3(2k+1−s): choose the unique source and s−1 of its next k slots. In particular cards with s=1 can have a child H1 but zero parent H1 inclusion; with s=2 they acquire H3 and have no parent H3 to preserve.

The smallest all-triangle example C3[C3,C3,C3] has parent H1=Z and no higher regular groups. Delete one whole triangle; the two remaining oriented triangles are an ordinal join with H3=Z. A primitive integral generator is the concatenation of their two directed 1-cycles, a sum of nine 3-paths. This is a concrete counterexample to any claim that vanishing H3 is hereditary under induced deletion. An exact finite replay on all 511 nonempty cards compared both ordinary regular and distinct-vertex stacks over F2: 346 have (β1,β2,β3)=(1,0,0), 162 have (0,0,0), and three have (0,0,1). The latter have kept masks 63,455,504 with groups of consecutive labels 0…2,3…5,6…8. This finite check agrees in both conventions at these degrees, but only the regular theorem was proved for all orders.

## Cross-index

* [S38 weighted parent H1 deletion law](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) distinguishes card homology from the marked inclusion; the new result supplies the previously missing higher regular path groups.
* [S65 carousel winding versus Paley wrap](https://github.com/eliottcassidy2000/each-problem/commit/b5c93df0e4fff3fe3ae0e35a609a09a51ea04330) supplies the actual no-wrap lift carrier, rather than the scalar score or walk count.
* [Independent integral H3 join generator/deletion family](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) is the complementary phenomenon: actual persistence of a parent class, not the creation just exhibited.
* The earlier [rootwise forbidden constraints](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) explain why the cyclic-lift chain quotient is exact even in characteristics dividing the rotation order, before any spectral decomposition. The present proof uses the infinite shift and is integral.

The open comparison left by this addendum is whether the distinct-vertex model admits a different homotopy or an actual counterexample on an unequal carousel substitution. Its chain prism may repeat labels, so the regular proof cannot be carried over by notation alone.