# S48: all antipodal completion types, with an invariant transitive-set polynomial

**Proved** for every even clock size 2m (m>=2); exact Hamilton-path census on the fourteen-clock. The LRC symmetry argument is not a proof of LRC(14). The tournament forgets even the sign of the instantaneous threshold margin.

Source [mac-mini S48](https://github.com/eliottcassidy2000/math/commit/efdaa2a1f007f99d4a558bc52a7f2e08cd179640), [receipt](https://github.com/eliottcassidy2000/math/commit/de8942da6ccfcbc06c5c1d80ca9a7b072e753e0f). Later [HYP-2924 summit atlas](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2924-lrc14-tournament-realizability-summit-atlas.md) already enumerated the seven-vertex antipodal selections (10 classes, 128 labels), and explicitly cautions that its quotient destroys off-apex escape size. The argument below identifies it with the full 14-vertex completion space and generalizes both spaces. It is not a claim that an order-two automorphism is a necessary condition for an LRC counterexample.

## 1. Exact unmarked isomorphism classification

On Z/(2m), fix i->j iff 0<j-i<m mod 2m. Resolve the m diameter arcs by bits b_i, where b_i=1 means i->i+m and b_(i+m)=1-b_i. All completions number 2^m.

The out-neighborhood of i is the consecutive directed transitive chain i+1,...,i+m-1, with i+m appended iff b_i=1. Its unique source is i+1. Thus the tournament itself intrinsically recovers its successor permutation. ANY isomorphism between completions is a rotation, not an arbitrary relabeling. Conversely rotations act on the antiperiodic binary words precisely as shifts. Burnside gives

    N(m) = (1/(2m)) sum_(d|m, d odd) phi(d) 2^(m/d).

Even-order rotations fix no word (an even-order subgroup contains the antipode); odd-order d rotations reduce to the antiperiodic word of length 2m/d with 2^(m/d) possibilities. The automorphism group is cyclic odd order dividing m.

The converse, re-expressed in the same clockwise chart by reflection, maps b_i to 1-b_(-i). On rotation classes the complement is shift by m, so self-converse classes are reflection-fixed necklaces. Their number is the average fixed count over the 2m reflection operators. A reflection i->r-i forces a contradictory b_i=b_(i+m) exactly when 2i=r-m mod 2m is soluble (r same parity as m). For the other m reflections the involution on diameter pairs has one fixed pair if m odd, none if m even. Each pair-orbit contributes two choices, giving 2^ceil(m/2) fixed bits. Therefore

    SC(m)=2^(ceil(m/2)-1),    nonself-converse pairs=(N(m)-SC(m))/2.

At m=7: N=10, SC=8, one converse pair. Nine classes have trivial automorphism; only the alternating word has group C7. The LRC observer can be retained as a mark, in which case all 128 labelled resolutions are distinct rooted completions (since a rotation fixing 0 is the identity).

## 2. Exact doubling dictionary: the seven-vertex and fourteen-vertex atlases are one

Partition a completion into the *winners* W of diameter edges (outdegree m) and *losers* L (outdegree m-1). Every winner selection contains exactly one vertex of each diameter pair. The loser shore is the antipodal copy of W. For distinct pairs, write e_ij for the winner-shore arc w_i->w_j. The matching w_i->l_i is directed forward; l_i->l_j has the same bit e_ij, whereas w_i->l_j and l_i->w_j have bit 1-e_ij. This follows because adding m to exactly one endpoint reverses every non-antipodal comparison.

Hence the whole graph is uniquely specified by its winner-shore tournament, with opposite cross-shore arcs. Any isomorphism of winner-shore graphs extends by the antipodal matching; an isomorphism of doubles restricts to winner shores because of their degree. This proves the exact shared type count, including converse (the loser shore has the same tournament, converse interchanges shores and reverses it). The HYP-2924 strict seven-point atlas is therefore not merely numerically similar: it is the full isomorphism classifier of the fourteen-point completions. For every m the same correspondence holds.

This cross-reversed double is DISTINCT from [Shannon's alternating skew-double S117](https://github.com/eliottcassidy2000/each-problem/commit/2dbe27e5d8e05e1eafc12cdd3f9a4cc5fab813dc) (there only one internal shore is reversed). The transfer is to keep the named pair and give each of its four comparisons explicitly.

## 3. Every completion has the same transitive-subset enumerator

Let F(x) count all vertex subsets inducing a transitive tournament (including the empty one). Then for every b,

    F(x)=1 + m x(2+x)(1+x)^(m-1).

Proof: a subset containing two full diameter pairs contains the directed four-cycle of fixed off-diameter arcs, independent of their resolutions; it cannot be transitive. For any k chosen diameter pairs with no double occupation, choose a representative of each. A transitive selection has a unique source, and all its other representatives lie in the source's clockwise open semicircle. Conversely points in that semicircle including source are transitive. Each of the 2k possible source vertices chooses exactly one representative from each other pair in its semicircle, so the number of transitive selections on those k pairs is 2k. Sum over k>=1 to obtain 2m x(1+x)^(m-1).

For precisely one doubly occupied pair, let its oriented edge be w->l. Each further occupied pair must choose the point strictly between w and l clockwise, since the other point creates the triangle w->l->x->w. All remaining choices in that semicircle are transitive. The count is m x²(1+x)^(m-1). Add empty. Thus maximum transitive size is m+1, attained by exactly m subsets, all completions. Directed triangle number is m(m²-1)/3. At m=7 it is 112, never a discriminator. All binomial transitive-set counts erase the physical matching pattern, in contrast to the Hamilton path count.

Exact integer DP for m=7, one representative per rotation class (H is sum of last-vertex path counts):

| first-half bits | self-converse | H |
|---|---|---:|
| 0000000 | yes | 24104937 |
| 0100000 | yes | 24369345 |
| 0010000 | no | 24542997 |
| 0110000 | no | 24542997 |
| 0001000 | yes | 24603877 |
| 0101000 | yes | 24698969 |
| 0011000 | yes | 24781785 |
| 0100100 | yes | 24753381 |
| 0010100 | yes | 24815125 |
| 0101010 | yes | 24855901 |

There are nine distinct H values, exactly the converse quotient in this clock. At m=2..8, type / SC / distinct H counts were 2:1/1/1; 3:2/2/2; 4:2/2/2; 5:4/4/4; 6:6/4/5; 7:10/8/9; 8:16/8/12. This is a partial spectrum, not a theorem of H-injectivity at arbitrary m.

## 4. Every resolved tournament can lie on EITHER side of the actual threshold

For m>=3, put positions x_i=i/(2m)+eta u_i, u_0=0, with all u_i bounded by 2 and eta a sufficiently small positive rational. Preserve all off-diameter arcs by taking eta<1/(20m). To realize b_i, impose u_(i+m)<u_i iff b_i=1 (strict inequalities), which are independently assignable on disjoint pairs. Choose u_1=1 and u_(2m-1)=-1; those lie in distinct pairs for m>=3, both distinct from the observer pair. Complete each inequality by choosing its other coordinate one unit above or below. The observed minimum distance is now strictly GREATER than 1/(2m). Repeating with u_1=-1 and u_(2m-1)=1, completing the same inequalities, gives strictly LESS, with identical marked tournament. All positions are rational, so multiplying by the common denominator gives actual integer-speed phases at one rational time. This is about one time, not the global maximal margin. It establishes that an arc-only observation cannot certify even the sign around that time without more geometric marks.

## 5. Archive joins and replay

- [Luminet 64-to-four dodecahedral orientation law](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/research/luminet-dodecahedral-tournament-64-orientations-and-sheet-holonomy.md) retains neutral antipodal pairs and has odd stabilizers. Here the cyclic stabilizer classification is available through the intrinsic successor.
- [Circulant necklace differentiation / odd-weight derivative](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/results/circulant_necklace_bijection_20261020/CIRCULANT_NECKLACE_BIJECTION.md): the same negacyclic derivative maps b to an odd-weight length-m word and turns rotations into ordinary necklaces. Its prime-circulant graph context is different; the intrinsic successor provides our missing arbitrary-order type proof.
- [HYP-2924's selected apex atlas](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2924-lrc14-tournament-realizability-summit-atlas.md) is exactly the winner-shore read, not a new 7-vertex census.
- Kaczynski's [396 Mathieu pairing carrier missing antisymmetric orbital](https://github.com/eliottcassidy2000/each-problem/commit/3e268c52349aa9173c08045eff42da5239fa35b7) similarly requires a mixed operator to recover a coordinate erased by scalar orbit statistics.

Independent transitive-set subset DP: 252 literal completion boards for 2<=m<=7, 2,396,484 actual nonempty subsets and 8,184 signed cross-copy comparisons. Full rotation/H census up to m=8. Analytic arguments above make the statements all-orders except H census.
