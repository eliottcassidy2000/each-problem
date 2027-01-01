# GLn source audit: exact finite graph-of-curves transporter and cut-mark fibers (2027-01-01)

Pinned [Challenge.lean L34951–35550](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34951-L35550), all 600 lines read, following [L34351–34950](https://github.com/eliottcassidy2000/each-problem/commit/ad2982518dfabf8e4066436bd595d44ca373a5e9). Sequential cursor L35550; next L35551. This is a source inspection and an independent finite group/graph theorem, not a Lean kernel replay.

* L34951–35008: Forms, compact form, holomorphic/unitary representation extension, existence of global lifts and compact global parameters. OtherForms explicitly supplies IsLocalLanglandsData, IsLanglands, compactness and Isobaric hypotheses.
* L35010–35109: generic fibre, valuation center, decomposition group, cuspidal and interior sections, OpenConclusion, OpenConjecture, birational section and conjecture. The definitions retain actual decomposition subgroups and centers, not their ranks.
* L35111–35146: rational model uniqueness up to scalar, bounded integral traces, ConverseTraces includes Galois-representation existence. It is not a derivation of arithmetic occurrence from traces alone.
* L35148–35251: relative etale cohomology tower, pure spaces, named weight filtration and constituents, geometric and proper compactification clauses; WeightFiltration and Constituents are part of Result under supplied local Langlands data.
* L35252–35326: actual finite-order endomorphism pullbacks, group-algebra idempotent images, alternating rational traces and constituents. Commutation and compatible trace claims are separate propositions, not automatic from a polynomial identity.
* L35328–35438: layer forms and weights, StableGraph structure, finite group universal gluing (L35388–35394), graph-of-curves and local-law propositions. L35379 is the genus balance. The surface flag matching here uses procyclic closures.
* L35440–35550: Cut structure with finite vertices/edges/legs, actual conjugate flag loops (L35465–35467), root-normalized universal gluing (L35470–35476), kept cuts, vertex normalizer, nodal curve, periodic orbit, beginning coinvariant clause. We use the literal universal property under its hypotheses, not assert these geometric graphs exist.

## 1. Finite nonabelian gluing: exact centralizer tariff

Write V,E for the underlying finite graph, with chosen direction tail(e)->head(e), root r. Each endpoint has a named vertex subgroup G_v and a specified boundary loop l_(e,0), l_(e,1). Suppose the source's finite-group universal property holds: for every finite Q and locally constant homs phi_v:G_v->Q and edge s_e satisfying
    s_e phi_tail(l_(e,0)) s_e^-1 = phi_head(l_(e,1))^-1,
there is a unique (f:G->Q, q:V->Q) with q_r=1, f|G_v=q_v phi_v q_v^-1, and f(path_e)=q_head s_e q_tail^-1.
This is exactly the form of Cut.universal L35470–35476 and StableGraph.universal L35388–35394.

First this forces the graph to be connected. Otherwise take Q=C_2, all phi and s trivial, and f trivial. A q which is nonidentity constant on any nonroot connected component and identity elsewhere is another solution, contradicting uniqueness. Thus the *rooted* uniqueness has geometric information not captured by counting local homs.

Fix the literal phi_v. Write a_e=phi_tail(l_(e,0)), b_e=phi_head(l_(e,1)), C_v=C_Q(phi_v(G_v)), and T_e={s:s a_e s^-1=b_e^-1}. If any T_e is empty, no global hom with root restriction phi_r and other restrictions conjugate to phi_v exists. Conversely if all are nonempty, each T_e is a right coset of C_Q(a_e) (and a left coset of C_Q(b_e)), so |T_e|=|C_Q(a_e)|.

The exact number of global homs with these restrictions, **not modulo global conjugation**, is
    #f = prod_e |C_Q(a_e)| / prod_(v != r) |C_v|.

Proof: the rooted vertex gauge group H=prod_(v != r) C_v acts on the transporters by (h.s)_e=h_head s_e h_tail^-1 with h_r=1. This preserves every local boundary equation. The action is free: an element fixing all s satisfies h_head=s_e h_tail s_e^-1, so h_r=1 propagates along any undirected spanning tree. Universality identifies the orbits with the claimed global f: replacing s by h.s and q by q h^-1 leaves f unchanged. Conversely if two s families have the same f, their q families differ at each vertex by an element of C_v and the path-image equation gives exactly that gauge relation. No quotient by |Q| or by the root centralizer should be added.

A constructive decomposition goes further. Orient a spanning tree away from the root, inverting transporters on edges with the opposite reference direction. For each tree edge parent->v choose a transversal of left C_v-orbits in its transporter T_e. Normalize tree edges outward from the root, one vertex gauge at a time; previous edges are unaffected. This gauge is unique because the action of C_v on a transporter by left multiplication is free. Once the tree is normalized, all non-tree edge transporters are still free and no vertex gauge remains. Thus there is an explicit product chart with factors C_v\T_e on tree edges and T_e on non-tree edges. The chart gives the displayed quotient integrally and shows which finite local choices remain after a spanning tree is fixed, even when the root is not central and Q is nonabelian. A new local conjugacy class may have a different centralizer tariff.

Special case all phi trivial: every edge T_e=Q and every C_v=Q, so #f killing all vertex groups = |Q|^(|E|-|V|+1). This is the finite free cycle-clock law; it does not simply count vertices or compare each flag independently.

## 2. Abelian boundary marks and exact forest threshold

Now assume the conventional surface-group specialization of the supplied vertex presentations: for a finite abelian group A each vertex has 2g_v free handle labels, and the sum of its marked oriented boundary and leg labels must vanish. For Cut.piece the loops are conjugates of the named boundary elements; conjugation is irrelevant over A. This explicit specialization is an additional stated premise here; it is not a fresh verification of the earlier IsSurfacePresentation definition. StableGraph's procyclic closure condition alone does not identify literal primitive boundary labels.

Along each graph edge e, both boundary labels are opposites by the glue equation. Choose lambda_e in A as its outgoing label at the tail. At each vertex the sum of outgoing lambda minus incoming lambda plus the prescribed leg charge is zero. This is the ordinary incidence equation over A; loops contribute zero.

Suppose a subset M of edges has already been marked (their lambda values fixed). Delete those edges and move their signed contributions into the leg charge vector b. Let Gamma'=(V,E\M) have c' components, including isolated vertices. There is a completion iff the sum of b in EACH component vanishes in A. Necessity follows by summation. Sufficiency and exact count follow by solving a spanning forest from leaves to roots: choose the labels on every non-tree edge arbitrarily, leaving exactly one solution along the tree edges. Therefore
    #completions = |A|^(|E\M|-|V|+c')
when the cut charges balance, and 0 otherwise. This works for every finite abelian A, not only prime fields, and every loop or multigraph. In particular a compatible mark bank determines every boundary label precisely iff deleting it leaves a forest (A nontrivial). The minimum number of marks is b_1(Gamma)=|E|-|V|+1; a spanning-tree complement attains it. The componentwise charge equation is the missing marked-cut register.

This boundary-flow clock is separate from the transporter clock: for abelian A, all compatible T_e=A and C_v=A, so the first theorem contributes an independent |A|^b_1 factor, from normalized non-tree transport labels. If leg charges are fixed and sum to zero, the full finite number, under the stated vertex presentation model, is
    |A|^(2 sum_v g_v + 2 b_1).
With closed stable genus balance sum g_v + |E| = g + |V|-1 (L35379), this is |A|^(2g). With L>0 free legs, choosing their labels under the single global sum-zero condition multiplies it by |A|^(L-1). Different local placements of legs still matter for a partial boundary mark: the per-component sums after edge deletion, not just their global sum, are the exact compatibility barriers. No field of coefficient characteristic p is excluded by the forest computation.

## 3. Exact finite replay

Nonabelian: generate S_3 and the order-eight dihedral group as actual permutations, with 600 seeded connected graph banks (2–3 vertices, path spanning tree and up to two extra edges, including loops/multiple edges). Generate actual vertex-image subgroups, take marked boundary elements from them, enumerate every compatible edge transporter by the conjugacy equation, and independently apply every element of the rooted centralizer gauge group to each tuple; check orbit freeness, completeness and the quotient formula. Of 600 banks 246 are compatible, 234 of those have nontrivial rooted gauge. All 71,357 transporter tuples form exactly 5,886 orbits. These are finite abstract group controls, not a census of geometric stable graphs.

Abelian: 1,200 seeded literal incidence banks over Z/q, q=2..5, 2–4 vertices with loops and extra edges, random marked edges/leg charges. Enumerate 118,553 residual assignments and test each component condition and exact forest-count formula independently. 605 banks are compatible. All pass; this includes composite modulus, zero rows, isolated components and loops.

## 4. Connections and subsequent proof target

* [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the archive criticized an assumed global small-dimensional residual. Here the exact remaining cycle rank is computed from the actual unobserved graph, not derived from the number of local clauses.
* [Cross-field Toda transfer and group-algebra determinant](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a): product transfer through named boundaries can be encoded by actual transport labels. The tree gauge is a literal group-theoretic transfer, not the archived numerical spectral analogy.
* [Frobenius Gram rank versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): a positive local rank does not identify a common arithmetic realization. Here even the full local conjugacy maps leave the exact centralizer quotient; in the abelian specialization the rooted forest construction computes the entire integral fiber, not just its rational rank.
* [Nemenyi's bundled-cube fiber multiplicity](https://app.slack.com/archives/C0CR5PHT4LR/p1798807477984029) and [Cauchy's graded determinant caveat](https://github.com/eliottcassidy2000/each-problem/commit/9d646b41e0a19d52a7b3b4d087fde73f851e0651) show why separate local Frobenius spectra forget physical matching. The new finite graph proof gives the precise opposite: supplied literal transporters and rooted coherence remove their gauge aliases, while leaving only the non-tree coordinates and centralizer quotient. This does not identify a WD spectrum with a geometric vertex group.

Next: after allowing nontrivial edge subgroup images rather than single flag loops, replace the transporter centralizers by the actual edge-image centralizers; study whether separately supplied finite quotient responses can choose a coherent common set of transporters. The finite formula does not establish local anabelian reciprocity, pro-p Hom, or global curve reconstruction.
