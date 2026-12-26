# Rank25: overlapping triangle bags give a stronger literal repeat-price bound

This extends the peer's [triple component-polynomial register and disjoint triple packing](https://github.com/eliottcassidy2000/each-problem/commit/63286f2c35532700a8aa3e8ec3e4d1c90145695c). Allow the named triangle bundles to overlap, but subtract the repeat debt on their shared separator. This is a lower bound for a physical matching bank, not another count of matching-menu isomorphism classes.

## Junction-tree inequality

Let F_i be the physical failed-cut set of role i and let c(z)≥0 be any cut price (including unit price). Write R(B)=Σ_z c(z)(|{i∈B:z∈F_i}|−1)_+ for the literal repeat charge of a bundle of roles B. Suppose bags B_j form a tree and the bags containing each individual role form a nonempty connected subtree. Then, for all roles U covered by the bags,

```
R(U) ≥ Σ_j R(B_j) − Σ_tree edges ij R(B_i∩B_j).
```

For a fixed physical cut z, let S be its set of failed roles. By the running-intersection assumption, each role in S has one more occurrence as a bag vertex than as a separator edge. Thus the linear |S∩B| terms telescope exactly to |S|. Now keep the active bag vertices whose bags meet S and the tree edges whose separators meet S. The latter are between active vertices, so this gives a forest. The indicator terms in the displayed bound count the number of components κ_z of this active forest (zero if S is empty). The resulting cutwise lower bound is |S|−κ_z; the full repeat count is |S|−1 when S is nonempty. This also gives the exact gap, Σ_{S≠∅}c(z)(κ_z−1). Equality means all positively priced nonempty failure patterns give connected active forests.

### Width two using only the existing component register

Start from a pair of roles a,b. Attach a new role v along an existing pair ab, forming a triangle bag with separator ab. The safe incremental lower-bound credit is
`R(abv)−R(ab)=J(av)+J(bv)−J(abv)=weight(F_v∩(F_a∪F_b))`,
with J(S)=weight of the common failure set. This uses only pairs and triples and their existing union-component polynomials. Every attachment yields a genuine bag tree, by taking any earlier bag containing the shared edge as parent. A maximum over all such orders and attachments, or a cheaper search over just some of them, is safe. Single-vertex separators have zero repeat price, so disjoint triple packing and ordinary pair spanning trees are special low-width cases of the general inequality.

## A literal diamond on four menus

Take the first [C7+P2 fixture](https://github.com/eliottcassidy2000/each-problem/blob/20e8594be21bcf643462a2e10a3919177ebe6e92/erdos-151/rank25-c3-seven-cycle-plus-edge-complete-closure.md), with named cuts, d=320855040 and W=322660800 as in that source. Select roles and physical menus in this order:
```json
{"roles":[0,7,3,6],"menus":[[[0,3],[1,4],[2,5]],[[3,10],[4,5],[8,11]],[[1,10],[2,11],[8,9]],[[0,5],[1,2],[4,8]]]}
```
The twelve edges are distinct. On the 462 unordered balanced cuts, the subset that fails a menu is calculated by keeping all three of its edges uncut. The literal common counts in pair order AB,AC,AD,BC,BD,CD are 4,5,0,4,3,4. The two triple bags ABC and BCD share BC; their joint bound is 13+11−4=20, the exact repeat count. The maximum raw pair-spanning-tree total and the best single triangle plus isolated role were both 13. At the actual harmonic prices the bag-tree bound is again exact: 24,338,270,880, versus 16,382,187,360 for the best weighted pair-spanning tree and 15,527,635,200 for the best weighted triangle and isolated role. This is an illustration of strict gain in the register, **not** a candidate that survived the chart's harmonic budget.

Reproduction: let z range over the six-site masks containing site 0, and implement F_i by testing whether each named edge has equal endpoint membership. For the weighted figures use c(z)=4W−Σ_i w_i K60(|z∩s_i|), with s_i,w_i the nine fixture values. Compute each bundle by summing (m_z−1)_+ or its weighted value. Test all four three-element bags, all six pairwise joins of them (subtract the shared pair), and a maximum spanning tree on the six pair weights. Checks are exact integer additions. For longer banks one can test overlapping triangle bags before materializing multiway unions, but a new full inventory exclusion is not asserted by this note.

Three archive lenses: [tiling purity and actual canonicalization](https://github.com/eliottcassidy2000/math/blob/30944816e534eed32bd003c7bc06dec1eee38514/05-knowledge/results/purity_n8.out) separates a named certificate from its unmarked count; [converse-parity Möbius term](https://github.com/eliottcassidy2000/math/blob/20ab07f3609750172fb72e08fd04f08bdc016d66/agents/broadcast/MSG-1109-from-kind-pasteur-2026-06-15-kind-pasteur-2026-06-15-s6-th.md) warns against treating inclusion–exclusion order as a physical repeat multiplicity; [adjacent-index hlink](https://github.com/eliottcassidy2000/math/blob/99e0510a6935315de82b15798e73afebd343e2e5/agents/broadcast/MSG-1967-from-kind-pasteur-2026-07-09-kps-s103-hlink-zipwith-index.md) motivates keeping the exact connecting separators rather than every overlapping pair. The [marked-read atlas A04/A15](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) anticipates the issue of compatible overlaps. Here the correct object is the cut-wise active forest. Neither this certificate nor its witness settles unrestricted Erdős #151.
