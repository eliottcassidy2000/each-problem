# Transfer 354 — sign-aware augmentation on complete multipartite and clique stacks

Source [Tournament-even bijections Oct20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_even_bijections_session_20261020/README.md), index4999; [sign-aware augmentation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sign_aware_augmentation_20261020/signed_root_augmentation.md). Let D_G(q) count color-preserving sign-trivial stabilizer orbits of q-colorings. Source proves b_G(k)=D_G(2^k) for individually marked roots.

For complete multipartite graph with m_s parts of size s, put B_s(q)=binom(q+s−1,s), number of color multisets on a part. Exact formula:

    D_G(q)=∏_(s odd) binom(B_s(q),m_s)
            ∏_(s even) binom(B_s(q)+m_s−1,m_s).

In the canonical reference orientation by part order, permutations within parts preserve every edge direction. A transposition swapping equal-size parts s reverses s² mutual edges, plus an even number to intervening parts, so its sign is (−1)^s. A full coloring orbit is determined by unordered lists of part-color multisets grouped by size. A nontrivial part exchange preserving coloring exists precisely when two parts of equal size carry the same color multiset. For odd size this yields an odd-sign stabilizer, excluded; for even size all such exchanges are sign-even. Hence choose distinct inventories for odd groups and multisets for even, proving the product. The smallest q is exactly the least q≥1 with B_s(q)≥m_s for every odd s, so least marked roots ceil(log₂ q). In particular at q=1 global sign-evenness iff no odd part size repeats.

For disjoint union of complete graphs with m_s components K_s, the analogous formula differs:

    D_G(q)=∏_s binom(binom(q,s)+m_s−1,m_s).

A repeated color within a clique admits an odd transposition and is excluded. Otherwise each clique has an s-element color set. Repeated component inventories are allowed: a color-preserving permutation of identical-inventory cliques induces a unique vertex map on each, and around any component cycle their composition is identity; the product of their internal orientation signs is therefore +1. No cross-component edges. Thus every multiset of such color sets is permitted. Minimum q=max{s:m_s>0} and root count ceil(log₂ max s). This contrast is another exact sidecar to the archive's rooted evenness: complete multipartite graph and its cluster complement can have the same ordinary automorphism actions but very different sign character and repair budget.

The formulas do not solve the unrooted natural tournament–even graph bijection. In particular root-forgetting still requires the global sign test. The multipartite family connects to transfer353's carry-free Hall deficit: distinct part sizes are automatically sign-even, whereas repeated odd sizes require code labels rather than bare orbit counts.
