# Historical 2026-11-04 kind-pasteur S9 revisited: exact common-end censorship by SCC ordering

**Status:** proved all-order decomposition and exact target-count law for labelled hereditary-profile classes. Resolves the source's question whether the common-end argument can be inferred from hereditary profile equality at order at least six, negatively. It does not settle the original two-port collision question or the modulo-eight strong-child conjecture.

Sources: [S9 close-out receipt](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12), [reviewed THM-4864 proof](https://github.com/eliottcassidy2000/math/blob/a3d1edcbabe4a068bcd3cac396f774c3b2034f12/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md), [common-end census](https://github.com/eliottcassidy2000/math/blob/a3d1edcbabe4a068bcd3cac396f774c3b2034f12/05-knowledge/results/reversal_cube_mod4_anchor_20261104/residual_c3/README.md). The source excludes unchanged/reversed children with a common end from a module-reversal collision, and reports 64/64 common-end pairs at order four, but 320 of 3360 eligible order-five pairs have no common end. The exact counts and all-order obstruction follow from the physical SCC structure, without testing exponentially many contexts.

## 1. Hereditary profiles determine the SCC sets, not their order

For a labelled tournament T, let hereditary profile equality mean equality of complete path-cover profiles on every named induced subset. Equivalently require the same Hamilton path count on every subset: the path-cover coefficients count partitions into named nonempty sets with the product of H(T[S]) across their parts, and H is the one-part coefficient.

The directed-triangle hypergraph consists of the three-element vertex sets inducing a directed cycle, with isolated vertices retained.

**Lemma.** Its connected components are exactly the strong component vertex sets of T.

Proof. Every cycle lies in an SCC, so hypergraph components cannot cross an SCC. Conversely let x lie outside a nontrivial triangle component. Its arcs to the vertices of any directed triangle in that component must be uniform: if x beats some and loses to others then an edge of the directed triangle goes from a vertex x beats to one that beats x, giving a directed triangle with x. Uniformity propagates across a chain of intersecting triangles. Thus x has uniform orientation against the entire component, and similarly any two components have uniform intercomponent arcs (first vary one endpoint, then the other). A directed triangle of components would lift to a directed triangle meeting three components, impossible. The quotient is therefore transitive (a shortest directed cycle of longer length has a chord reducing it). These component sets form the ordered SCC decomposition. QED.

Hereditary profile equality preserves the cyclic-triangle hypergraph, because on a triple H=1 or 3 distinguishes transitive or cyclic. Thus it preserves physical SCC sets. This is consistent with the S188/S189 reviewed module-decomposition machinery cited by S9; the following count makes the lost order explicit.

Let the SCC sets be A_1,…,A_c and let h_i be the number of labelled tournaments on A_i with hereditary profiles matching T[A_i]. Then the hereditary-profile class of T consists precisely of **arbitrary orderings of these c component sets**, with independent choices among the h_i interiors.

Necessity follows from preserved SCC sets and inherited profiles. Sufficiency follows from multiplicativity of the labelled path-slot polynomial on an ordinal sum: each named slot traverses the intersected components in that order, regardless of the particular ordering, and the component-interior induced profiles agree by assumption. The same argument applies to every induced subset. Thus class size is c!∏h_i. A replacement interior is strong whenever its original nontrivial SCC is strong, by preservation of its triangle hypergraph; singleton interiors are unique. No unproved claim about heredity inside the nontrivial SCCs is needed.

## 2. Exact common-end law

A vertex is a source or sink of T iff it is the singleton SCC at one of the two ends of the SCC ordering. For c≥2, let e=|End(T)| (0,1 or 2). The number of labelled hereditary-profile targets T' having End(T)∩End(T') empty is exactly

    (c−e)(c−e−1)(c−2)! ∏_i h_i.

Proof: the e source end labels are distinct singleton component sets, and cannot occupy the first or last component of a target ordering. Choose ordered endpoint components from the other c−e sets, freely permute the middle, and independently fill the components. The displayed conditional fraction is therefore (c−e)(c−e−1)/(c(c−1)); it is independent of the sizes and hidden interior multiplicities.

More strongly, if s of the c component sets are singletons, the exact count of targets with a prescribed end set E is:

* E=∅: (c−s)(c−s−1)(c−2)! ∏h_i.
* E is one of the singleton labels: 2(c−s)(c−2)! ∏h_i.
* E is a specific pair of distinct singleton labels: 2(c−2)! ∏h_i.
* All other E: zero.

This follows by choosing which singleton (if any) sits at either ordered endpoint; the unspecified opposite endpoint is nontrivial when exactly one singleton is present.

**Counterexample at every n≥5, with actual sources/targets sharing no end:** take one cyclic triple C and n−3 singleton components. Put singleton a at the first position, then the remaining singletons, then C. Reorder with another singleton b at the first position, retain C last. Both have exactly one end, respectively a and b, no common end, and the entire hereditary profile matches. Thus the common-end criterion cannot cover all nontransitive children at any order ≥5. It remains a valid sufficient modulo-4 separation condition, not a universal necessary property derived from heredity.

## 3. Exact small-census recovery

At order four a nontransitive source with an end consists of C3 and one singleton; the unique singleton is necessarily an end in every target. There are 4 choices of its label, 2 orientations of C3, 2 orderings and 4 target choices: 64 common-end pairs.

At order five the C3+two-singletons case has 10 choices of triple and two cyclic orientations. Four of six source orders have exactly one end, and for each of those, two target orders have the opposite singleton end, with two target orientations of C3. This gives 10·2·4·2·2=320 non-common-end pairs. The remaining source/target cases, including a strong four-vertex component plus a singleton, necessarily share the singleton end. Exact enumeration of all labelled tournaments through n=5 grouped by H-vectors on all subsets: n=3,4,5 yield 2,11,208 classes respectively. Formula verified on 36,640,17760 ordered pairs with c≥2. Among nontransitive sources with an end the observed (common,noncommon) are (64,0) at n=4 and (3040,320) at n=5, reproducing the source census. Subset endpoint recurrence enumerated the H-vectors; reachability independently calculated SCC sets. The proof is all-order.

## Crosswalks and next step

- [S9 weighted E1 identity](https://github.com/eliottcassidy2000/math/blob/a3d1edcbabe4a068bcd3cac396f774c3b2034f12/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md) is load-bearing specifically at a named common end. The SCC ordering formula quantifies how a changed interior can lack that common end without changing even the full hereditary response.
- [S172 one-vertex contextual response and higher-path memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/squares/NOTE.md) separates equal present aggregate from a changed named attachment. Here hereditary equality forgets the global component ordering while the actual endpoint mark can differ.
- [S166 Cartesian flip product theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md) retains ordered SCC blocks under actual isomorphism. The same blocks may be freely permuted in an arithmetic hereditary observer, so class and response differ.

Peer Weil's [star/rebase connectivity](https://github.com/eliottcassidy2000/each-problem/commit/da2aa66ad216461c8aee4bb933ac70749fb05d94) makes permitted-operation dependence explicit, and Fermat's [neutral core SCC invariant](https://github.com/eliottcassidy2000/each-problem/commit/222eae81e258f94a05582a1a562cbe58170a84aa) demonstrates why equality of the entire hereditary scalar profile does not imply a neutral physical path between the reordered named graphs. [Abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) and [translations](https://github.com/eliottcassidy2000/translations) searched for the hereditary SCC mechanism. The numeral 320 is the observed old census count, not evidence for an unrelated formula.

**Next falsifiable test:** use a second named root pair inside the first/last SCC, rather than requiring a common vertex end, to derive a mod-4 or mod-8 separator for these reordered children. The quotient model now supplies exact endpoint choice counts, but the full one-child modulo-eight conjecture HYP-9456 remains open.
