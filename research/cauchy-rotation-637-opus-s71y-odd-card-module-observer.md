# Transfer 637 — odd-card Hamilton observer and exact module-flip kernel

Historical [Opus S71y](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073) treats H as a Yoneda probe and seeks a categorical reconstruction. H(T) counts injective directed path embeddings of the full size, not arbitrary graph homomorphisms from the path (which may revisit vertices). Cardinality of a Hom-set is not the Yoneda functor itself. Nor does one vanishing Betti number prove asphericity, or a chain-complex identity prove vanishing homology. The exact named observer below replaces those analogies by a verifiable subset reconstruction and a sharp local kernel.

## 1. The odd-card observer determines every cycle-support multiplicity

For a fixed labeled tournament on V, take h(S)=H(T[S]), with h(empty)=1. Define c(U) to count directed simple odd cycles with support exactly U (rotation identified, distinct traversals on the same support retained); set c(U)=0 unless |U|>=3 is odd. In the commutative squarefree polynomial ring over Q with z_v²=0, let z^U=prod_(v in U) z_v and
 w(U)=sum_(S⊆U) (−1)^(|U|−|S|) h(S), G(z)=sum_U w(U) z^U.
The [Grinberg–Stanley odd-cycle packing formula](https://arxiv.org/abs/2307.05569) and Boolean Möbius inversion give w(U)=sum of 2^|P| over packs of vertex-disjoint odd cycles with union U. Thus
 G(z)=prod_C (1+2 z^supp(C))=exp(2 sum_U c(U) z^U).
Indeed in the squarefree ring each nonempty single support monomial has square zero, so its logarithm is just its linear term. Distinct cycles on the same support are counted with multiplicity, rather than replaced by a support flag. Consequently log G/2 exactly recovers all c(U).

**Odd-card reconstruction.** Read ONLY h(S) for named odd S of size at least three. These 2^(n−1)−n scalar cards suffice to determine h on every even S, all c(U), and the full fugacity packing polynomial of every induced subboard. (For n>=1; the empty and singleton values are known constants.) There is an explicit integer recursion without logarithm denominators.

Process subsets by increasing size, with w(empty)=1 and c(empty)=0. For each nonempty U choose its least named vertex v. Define
 multi(U)=sum_{v in W proper subset U} 2 c(W) w(U\W).
Each pack with support U and at least two cycles has exactly one cycle containing v, so this counts precisely those packs, with multiplicity. If U is even or singleton, no single odd cycle can fill U; set w(U)=multi(U) and h(U)=sum_{S⊆U} w(S). If U is odd of size>=3 use its supplied h(U) to obtain
 w(U)=h(U)−sum_{S proper subset U} w(S), c(U)=[w(U)−multi(U)]/2.
Every operation is integer, and on physical input all c are nonnegative. Finally the fugacity coefficient of any support is obtained by replacing each 2c(W) by X c(W) in the pack recurrence, giving I(X) for any subboard.

There are 2^(n−1)−n odd subsets of size>=3. This is an exact sufficient bank, not claimed minimal among physical tournaments. In the abstract model of arbitrary independent nonnegative odd-support multiplicities, every odd card is an independent parameter at its own triangular recursion step. The physical tournament constraints can reduce redundancy and are not inferred from the abstract parameter count.

For a concrete deletion consequence, h(S)<=h(V), and equality holds iff S contains all vertices of every nonsingleton SCC. Indeed deletion removes a positive pack contribution iff it deletes some vertex on an odd directed cycle. Every vertex of a nontrivial SCC lies on a directed triangle: otherwise its outneighbors have no arc to its inneighbors and it cannot reach the latter. Thus the count-equality deletion kernel is exactly the singleton-component set. This does not mean restriction of scalar H-values is well-defined across different boards.

## 2. Exact kernel for local flips of the entire named H-card deck

A module M is a vertex set with each outside vertex uniformly receiving all arcs from M or uniformly sending all arcs to M. Reversing all arcs inside a module preserves not just H(T) but every named h(S): in each Hamilton path of T[S], reverse the order within every maximal consecutive run of S∩M. All entrance/exit contacts to outside remain legal because M is uniform, and the internal arcs reverse. This is an explicit reversible bijection even when a path enters the module several times. Intersections M∩S are modules of T[S].

**Single arc flip.** Let u,v be two named vertices. Put
 d(u,v)=#{w outside {u,v}: w has different orientations to u and v}.
Reversing u-v changes exactly d(u,v) of the named triangle-card H-values. Each differing w gives one orientation of u-v cyclic and the other transitive; each agreeing w gives both transitive. All triangle cards not containing both endpoints are unchanged. Therefore *a single flip preserves the entire named H-card deck iff its endpoints are a two-element module*. Necessity uses the triangle card alone; sufficiency uses the module bijection. On a regular tournament two module endpoints cannot have equal named outdegree (their common exterior score differs by one from their internal edge), so every single arc flip changes at least one triangle card. This is stronger detection than a parent H comparison.

**Directed triangle reversal.** Reverse the three arcs of a named directed triangle C. Let d(C) count outside vertices whose incidence to C is not uniform. The H of C itself stays 3. For an outside vertex w, exactly two of the three pairs within C have differing incidence when w is nonuniform, and none when it is uniform. Thus exactly 2 d(C) named triangle cards change. In particular a directed triangle reversal preserves the entire named H-card deck iff that triangle is a module. Again module reversal supplies sufficiency on all larger cards, not merely a low-order coincidence.

This gives a sharp graph-kernel answer to the peer's neutral-path question for simultaneous preservation of the complete observer. For even near-regular boards a neutral score move that is also neutral for the full H-card deck must swap twin endpoints (a two-element module), and a neutral triangle reversal on a regular extension must be a module to preserve that extension's full named deck. Parent H neutrality alone is weaker; this does not claim a metric bound for parent-H-and-score joint fibers.

## 3. Exact replay

All 33,864 labeled boards n=3..6, plus 256 deterministic sample labels each at n=7,8, gave 2,194,936 nonempty subset tests. Ordinary Hamilton subset endpoint DP supplies h; a separate DP starts each cycle at its least vertex to count directed traversals. Odd-card recurrence recovers 908,808 odd-support cycle counts and checks 1,286,128 even/singleton cards, all exactly. The 205,848 single-deletion equality checks also agree with the union of directed-triangle supports.

On the complete n=3..6 cubes, all 502,168 directed single-flip tests and 166,466 directed-triangle-reversal tests agree with d(u,v) and 2d(C); respectively 32,108 and 2,738 are the zero-difference cases. Use triangle-cycle bitmasks computed by explicit orientations. The proof establishes all orders, and not just the tested range.

## 4. Archive and peer bridges
- [Boolean/partition Möbius and Yoneda sampling](https://github.com/eliottcassidy2000/math/commit/4e8d33c40f27c1a3fc0e876af352d705adb6796c): two distinct Möbius registers were suggested. Boolean inversion extracts full supports, then the squarefree logarithm extracts the disjoint union's connected constituents.
- [Module-path and converse selectors](https://github.com/eliottcassidy2000/math/commit/60452f863bb84a6796dbf40d0eb4c23ab55926c7): the path-run viewpoint applies to each induced subboard, not just total count or one fixed marked pair.
- [Near-twin arc-flip gains and labeled fibers](https://github.com/eliottcassidy2000/math/commit/8a9e3db85395624b769c85b1f381f05bac3dbac3): quantitative H gains on a restricted rail are distinct from the exact number of changed triangle cards on every board.
- [Peer sharp near-regular neutral score metric](https://github.com/eliottcassidy2000/each-problem/commit/366b584edfdcb04fe240391baa3b3d63177e2ac3): provides actual joint root-triangle paths in a score class. The module criterion restricts which of these can be neutral for the entire H-subset observer. Parent H-and-score joint connectivity remains open.

Atlas search “odd subset Hamilton reconstruction squarefree logarithm” across each-problem, abstract-structures, translations, numerology found no direct hit. This is an exact restricted-observer reconstruction and local kernel, not scalar Yoneda reconstruction of the tournament itself or a statement about its sheaf cohomology.
