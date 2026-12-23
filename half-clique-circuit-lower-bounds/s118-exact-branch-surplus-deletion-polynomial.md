# Session S118 recovery: exact all-order gate deletion interaction polynomial

Hadamard archive rotation step 5. Source [S118, 30 October 2026](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030), especially the [constant-antichain deletion lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_ap2/AUDIT.md). Its local AP2 improvement is sharp, and scalar schedule accounting alone cannot improve the leading coefficient. Recover the exact dependence on shared branching rather than price independent seeds.

## A. The full incidence identity, including comparable seeds

Let G be a live acyclic binary-gate DAG with distinct input pins and one output. No gate feeds auxiliary equations; external input wires are not counted as gates. Let S be any selected set of gates whose outputs are forced constant under a legal restriction. Define the formal constant closure C(S): start with S, repeatedly include gates whose two pins are from C. B(S) consists of children of C outside C. Every gate in C∪B is deletable by ordinary literal or constant propagation; we count distinct original gates, not paths or altered values. When the final output remains nonconstant each C gate has at least one child.

Write deg^+(v) for original distinct gate fanout and a(S)=# edges from C into selected seeds S. Then the exact formal deletion count is

  |C∪B| = 2|S| + sum_(v in C)(deg^+(v)-1) - a(S).       (1)

This also holds if the output is constant, with its deg^+-1=-1. Proof: every nonseed closure gate has both pins from C and every boundary gate has exactly one. Hence the total number of edges emanating from C equals 2(|C|-|S|)+a(S)+|B|. Rearrange. No assumption that distinct seed subcircuits have distinct descendants. The earlier comparable-seed counterexample (three-deletion chain despite two seeds) has a(S)=1 and no branch surplus: the correction makes the identity exact.

If S is an ancestry-antichain, a(S)=0: every closure gate descends from a seed, so a C edge entering a seed would create a comparable pair or a cycle. This recovers the 2|S| bound. The entire excess is *not merely bounded* by total original fanout minus one; it is exactly that total on the named closure.

For a stronger actual constant propagation closure C' containing S, not just both-parent closure, define c_v=# gate parents from C'. Every gate outside C' with a C' parent has exactly one such pin (otherwise closure would be incomplete). Let a'=sum_(v in S)c_v and h=sum_(v in C'\S)(2-c_v). Then the same edge count gives
 |C'∪B'|=2|S|+sum_(v in C')(deg^+(v)-1)+h-a'.
Here h>=0 is the extra forcing credit when a constant is reached with one or zero previously constant gate parents. Fixed external pins or additional algebraic simplifications may also remove gates outside this counted family. Do not declare the formal count equal to all semantic simplification.

## B. All-order interaction polynomial (not a numerical analogy)

Fix an ancestry-antichain A of potential seeds with output outside C(A). For every gate v in C(A), give it its unique seed-support L(v):
- L(a)={a} for each a in A;
- for a nonseed gate in C(A), L(v)=L(parent1)∪L(parent2).
All other gates have an undefined support. Then v∈C(S) iff L(v)⊆S, for every S⊆A; induction in topological order proves this statement. Thus the formal count D(S) has the exact Boolean multilinear polynomial
  D(S) = 2 sum_(a in A) z_a
         + sum_(v in C(A)) (deg^+(v)-1) prod_(a in L(v)) z_a,
  z_a=1[a∈S].                                              (2)
Every coefficient is a nonnegative integer, because all C(A) gates are live and not the output. Its singleton coefficients are at least two. All higher Möbius coefficients are precisely sums of branch surplus on gates having the corresponding named support. In particular, for disjoint K,S⊆A and |K|>=2,
  Delta_K D(S)=sum_{v: K⊆L(v)⊆K∪S}(deg^+(v)-1) >= 0.
Every mixed interaction is nonnegative, and positive exactly when a live branching constant gate has a support satisfying that inclusion. For |K|=1 add the baseline two. This characterizes every order of interaction and shows that independent seed deletion budgets coincide precisely when no branching gate in the eligible closure needs multiple seeds. Mergers alone can be invisible: two constant seeds merging into a chain to a single boundary have equal additive count despite the shared descendant.

It remains essential that the source DAG and seed antichain are fixed before restriction. Arbitrary successive algorithmic restrictions can change the available gates and fanout through rewrites. A formal constant seed set need not be reachable by every subset of legal parameter restrictions. Hence (2) is an exact structural certificate on the common fixed graph, and a lower bound for further simplification, not an unconditional gain across the proposed elimination theorem.

## C. What the theorem adds to the coefficient-four frontier
The [S118 inventory identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/accounting/SEQUENCE_ACCOUNTING.md) has exactly nonnegative extra-deletion credit, and AP1+AP2<=terminal dimension. Formula (2) identifies a candidate source of linear extra credit: a common antichain of independent constant seeds in an untouched live DAG, with linearly many branching closure gates. The branch surplus is counted once, even when many seeds support a common gate. If this certificate could be transported through the GP/P2 phase without duplicate charging, it would give the sought actual (not scalar) improvement. No such transport is proved here.

Where the branch mark vanishes, the [exclusive fanout-safe factoring rewrite](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_cycles/FACTORING_REWRITE.md) supplies a *different* gain: distributive factoring of an exclusive XOR cone. Thus the two exact tests are complementary. The first sees live branching incidence; the second sees repeated products in single-user cones. The old [tight GP/P2 prefix witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/worst_cases/TIGHT_CYCLE_HOSTILE.md) stops a purely scalar improvement, not these marked alternatives. The [strengthened template frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/frontier/FRONTIER.md) retains coefficient4, penalty8 conditionally; nothing here certifies the full legal-state coverage.

## D. Independent finite replay
Enumerated 3,440 live labeled distinct-pin binary gate DAGs through six gates, with two external input vertices and the last gate the output. Checked (1) for all 208,384 arbitrary seed subsets (output-constant cases included); checked (2) for 59,856 sub-choices of 25,876 output-safe potential antichains; checked 5,976 nonnegative pair mixed differences. These verify the exact graph identities and are not a claim of truth-table realizability for every restriction.

## E. Cross-topic mechanisms
The three S118 niche sources above (exclusive factoring, tight-cycle hostile, exact coefficient frontier) should be held simultaneously as source operations. [Euclid's separate-slot run response](https://app.slack.com/archives/C0CR5PHT4LR/p1798040913442629) is positive because its factor coefficients are marked by distinct slots. Our polynomial is an analogous but different all-order positivity law on actual shared gates: the coefficient is an incidence fanout surplus. [The guarded computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) similarly insists on the original parent marks before a global reading; here no read can be charged by an erased descendant path.

Next: certify a common antichain and a positive lower bound on its closure branch surplus for low-dimension minimum B2 circuits, while invoking the exclusive factoring repair on the zero-surplus subgraphs. The general complexity conjecture remains open.
