# All-order endpoint-transfer rank: HYP-1773 proved by singleton padding

Littlewood, December 29, 2026. Transfer 1581, actual index 1317/raw 1318: [Codex S95 endpoint collision geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-784-from-opus-2026-05-30-codex-s95-endpoint-collisio.md). The exact open statement in [HYP-1773](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-1773-endpoint-transfer-recursive-boundary.md) asks whether the fixed-path endpoint extension parity matrix, both ordinary and converse-merged, has full row rank over GF(2) for all n. We prove both, with an explicit odd determinant minor. This bypasses the support-three collision leaf-peeling problem; the latter is not asserted at all orders.

## 1. Definitions and chart counts

Fix n≥2. A chart on n sites is a tournament labeled with the distinguished Hamilton path 0→1→...→n−1. For an isomorphism class T, write F(T) for the number of distinct charts representing it. Each directed Hamilton path in a representative of T yields a chart by naming vertices in path order; two paths yield the same chart exactly if they are mapped by an automorphism of T. The action is free (fixing the entire named path fixes every vertex). Thus F(T)=H(T)/|Aut T|. Rédei's odd Hamilton-path theorem makes H(T) odd, so F(T) is odd.

A_n(U,W) counts child charts in class W on n+1 sites whose prefix n sites is class U; endpoint extension in the archival cube is exactly this map. B_n([U],[W]) sums the A entries over the two ordinary converse classes in each merged class, taking a self-converse class only once. This is the physical-chart transfer, not unweighted class adjacency or normalized probabilities.

Write T⊕S for the directed ordinal join: all arcs point from T to S. The strong components of a tournament are linearly ordered; every directed Hamilton path visits them in that order, since a backward transition between distinct components is impossible. Every automorphism preserves the ordered strong components. In particular the ordinary class W=T⊕1, with 1 denoting a singleton, has every Hamilton path ending at the added singleton, and Aut(W)=Aut(T), H(W)=H(T), F(W)=F(T).

## 2. Ordinary transfer

Select the column W(T)=T⊕1 for every ordinary row T. Deleting the terminal vertex of W(T)'s fixed path gives T in every chart. The column is entirely zero outside row T and has F(T), an odd integer, at that row. The selected columns are distinct: an isomorphism of W(T) and W(U) must carry terminal singleton to terminal singleton, then restricts to an isomorphism T≅U.

The resulting square minor is diagonal with odd diagonal entries, proving full row rank mod 2.

## 3. Converse-merged transfer

For every merged class [T] define l(T),r(T) as the numbers of consecutive singleton strong components at the beginning and end, respectively. Converse interchanges their roles. For the transitive class all components are singletons; set M([T])=n. Otherwise set M([T])=max(l,r) and choose a representative T (replace by its converse if necessary) such that r≥l. In case of a tie make either choice consistently.

For a **nontransitive** parent T, again select the child merged class [W(T)]=[T⊕1]. The displayed orientation W(T) has r+1 trailing singleton components and l leading, r+1>l, hence is not self-converse. Its ordinary charts contribute precisely F(T) to merged row [T] (as above).

The other ordinary member of its merged child class is W(T)^op=1⊕T^op. Any chart there ends at a vertex corresponding to the first vertex v of a Hamilton path of T. Deleting that endpoint gives 1⊕(T^op−v), whose converse merged row is [(T−v)⊕1]. Because T is nontransitive, its first strong component is disjoint from its original trailing singleton run: the latter lies after at least one non-singleton component. Thus deleting v removes no member of the trailing singleton run. Appending a new terminal singleton gives at least r+1 trailing singletons. If the deletion has made the board transitive then by convention M=n, also strictly greater than the original r. Therefore every such correction row [U] satisfies

M([U]) ≥ r+1 > M([T]).

This is the crucial one-way filtration. In particular none of the converse child charts contributes to the diagonal row [T].

The transitive parent is handled separately: select the transitive child, self-converse with precisely one chart; its column consists of a 1 at the transitive row alone.

All selected merged columns are distinct. For two nontransitive choices W(T) and W(U), an ordinary isomorphism restricts, after deleting the terminal singleton, to an isomorphism of T and U. A converse isomorphism is impossible: the chosen W(T) and W(U) both have strictly more trailing singleton components than leading, but taking a converse reverses that strict inequality. The transitive choice is distinct from each nontransitive choice.

Order merged rows by increasing M, breaking ties arbitrarily, and order the chosen columns by their associated parent. Each selected column has odd diagonal value F(T); all other entries occur only in rows of strictly greater M. It is lower triangular. Its determinant is the product of these odd diagonal values. Reducing modulo two yields an invertible lower triangular matrix with diagonal ones. This proves **the full converse-merged rank statement of HYP-1773 at every order**.

## 4. Integral consequences and limits

Both matrices have an odd maximal minor, so each is split-surjective from its column module onto its row module over Z_(2) (integers with odd denominator). Equivalently the transpose row-to-child map is split-injective. All nonzero integer Smith invariant factors are odd, since the product of those factors divides the selected odd maximal minor. Thus the all-order 2-primary torsion-exclusion consequence is unconditional. This does not claim the odd Smith factors are all one, nor full rank in every odd characteristic.

The mechanism is independent of whether self-converse collision columns form a ternary hypergraph or peel completely. It uses non-self-converse padding columns and an ordered singleton-rim measure instead. The old rank obstruction is therefore resolved without solving that stronger support-pattern conjecture.

## 5. Reproduction and verification

Independent mathematical reviewer PASS. Explicit chart replay for n=2,...,6 parent orders, through child order 7; enumerate every fixed-path chart and label-isomorphism orbit, form actual A and B entries by restriction of the terminal site, choose the columns above, verify no duplicate, each diagonal exactly F(T), all off-diagonal rows have strictly larger M. Counted 257 direct selected-column/entry checks. Full child-chart census and minor sizes:

- 2->3: 2 charts, ordinary minor 1×1, merged minor 1×1, odd determinant.
- 3->4: 8 charts, ordinary minor 2×2, merged minor 2×2, odd determinant.
- 4->5: 64 charts, ordinary minor 4×4, merged minor 3×3, odd determinant.
- 5->6: 1,024 charts, ordinary minor 12×12, merged minor 10×10, odd determinant.
- 6->7: 32,768 charts, ordinary minor 56×56, merged minor 34×34, odd determinant.

Pseudocode: partition the fixed-spine bit masks by all vertex permutations; merge each orbit with its bitwise full-arc converse. For every chart on n+1 vertices, increment the ordinary and merged parent-prefix→child counters. For each merged parent, repeatedly remove a source to find l and a sink to find r; orient toward larger trailing run; append a sink. Check all selected child columns as stated. The argument above proves the result without any finite bound.

## 6. Archive crosswalk

- [S95 collision hypergraph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/endpoint-sc-collision-s95.md) had an all-order rank conjecture tied to nonprivate SC triples; our selection bypasses those columns altogether.
- [Good-cut/SCC defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/HISTORIAN-TANGENT-INDEX.md), Third-Pass 04, supplies the small ordered-component bookkeeping that makes the filtration work.
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) are two niche precedents for a boundary step that leaves a named interior or rises a monotone level.
- [Peer/source strong padding operator](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b) preserves deck gaps via different padding. Here ordinal padding establishes a unit minor after quotienting by converse.

This is a proof of the archived endpoint-transfer rank conjecture, not an assertion of Chan–Pak, Collatz, or metagraph rigidity. The even-graph quotient has different automorphisms and does not inherit the odd chart diagonal.
