# S134 — Logarithmic actual induced-gap kernel and polynomial endpoint fence

Source [S134 descent theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md). It proves order ≤2K+2 and factorial endpoint bound at gain 2K. Combine [S124's even-path formula and exact trimmed-word bound](https://github.com/eliottcassidy2000/each-problem/commit/6ac33b87d897a4c60162fe6b39d8ff1ed5cee3f3), S133's exact SCC budget, and physical singleton order. This gives a substantially smaller actual kernel and polynomial endpoint bound, with no bounded-source assumption.

Let B(K)=max{3a+4b: 3^a5^b≤K}, the exact core budget of S133 (a,b≥0, b≤2 sufficient), and L(K)=floor(log2 K). In any induced pair A⊂T with positive gain H(T)−H(A)=2K:

    |core(T)| ≤ min(2K+2, B(K)+5L(K)+12),
    H(A) ≤ 2K · 3^[B(K)+4L(K)+6].

Thus H(A) ≤ 2·3^6 K^κ with κ=4+4 log_2(3)=10.339850... . The original gain-based finite reconstruction universe improves from 2^O(K²) to 2^O(log² K), since the **actual** pair simultaneously reduces to the logarithmic larger core. Every nested induced ray has at most O(X^(1−1/κ)) distinct H≤X, stronger than the old O(X loglog X/log X). No claim that exponent κ is optimal.

## 1. The marked-pair logarithmic bound

Use the archived S124 even-path identity: for old tournament U and distinct marks u,v, let

    c_uv = Σ_{even-vertex directed simple P from u to v} H(U−V(P)).
    b_uv = c_uv+c_vu.

These are positive integer weights, monotone under induced extension keeping u,v, by OCF positivity. For an apex x with an outgoing cut S, its actual half-gain is K=Σ_{u in S,v outside S,u→v} b_uv. The archive cut-pair theorem also gives H(U−{u,v})≤b_uv for every crossing, either by its single-edge path contribution or by direct even-path formula. We use these named weights, not arbitrary nonnegative cut values.

In fact for **any** U and marks u,v with b=b_uv, set W to the nonsingleton-SCC core of U−{u,v}; |W|≤B(b). All remaining vertices y_1,...,y_m are singleton SCCs of this deletion, totally ordered and pairwise transitive. Encode each by symbol [u→y]+2[v→y]. On the induced pair+singleton word, trim leading zeros and trailing threes. S124's exact residual lower bound is 1+2^(r/2−1) for even residual length r≥4, and 1+3·2^((r−5)/2) for odd r≥5 (short cases explicit). It applies because the complement now is transitive and its b is ≤b(U). Consequently residual length ≤2 floor(log2 b)+4.

The new point is to account for the trimmed flanks **even though W has not vanished**. Any leading-zero y that belongs to core(U) lies on a directed triangle. No such triangle is wholly within U−{u,v}, since y was a singleton SCC. It cannot use both marks (y beats both). It must therefore have the form y→w→z→y, where w is a mark, z belongs to an earlier SCC of U−{u,v}, and w→z. Every preceding singleton is a leading zero and beats both marks, so z∈W.

If there is any cyclic leading zero, choose the earliest SCC containing a z∈W beaten by at least one mark w. All cyclic leading zeros lie after that SCC, and every such y is dominated by z. If there are ell cyclic leading zeros, every odd subset of them in increasing order gives a distinct even-vertex path

    w -> z -> (chosen singleton vertices) -> w',

where w' is the other mark. There are 2^(ell−1) such paths, each contributing at least one to c_ww'≤b. Hence ell≤1+floor(log2 b). Reverse every arc and interchange the role of the ends to get the identical bound for cyclic trailing threes.

Combining the actual W, residual word, both cyclic flanks and the two marked vertices proves

    |core(U)| ≤ B(b)+4 floor(log2 b)+8,
    |core(U) minus {u,v}| ≤ B(b)+4 floor(log2 b)+6.

No cyclic vertex is lost by keeping these sets. This is a genuine arbitrary-complement generalization of the historical transitive-complement theorem. It also gives a fixed-b finite core compiler with named marks and their possible neutral SCC padding.

## 2. Affected strong SCC under vertex insertion

Suppose x is deleted from a nonsingleton SCC C of T. Put U=C−x, a=product H of other components, K_C=(H(C)−H(U))/2; then aK_C=k is the actual global half-gain, as in S134. Strong connectivity implies a crossing u→v with x→u and v→x. Choose one such pair: b_uv≤K_C. §1 bounds the parent core.

We must also count singleton SCCs of U that become cyclic only after x is present. If U has just one SCC it has no singleton SCC (|U|≥2). Otherwise, strong connectivity of C forces x to beat at least one vertex u_0 in the first SCC of U and to lose to at least one v_0 in its last SCC. Indeed all cross-SCC arcs go forward; a first SCC with no incoming edge from x cannot be reached from x, and the analogous obstruction holds at the last SCC. Every singleton SCC of U strictly between those components is totally ordered with all such singletons; say t of them. Choose any even subset and use the path u_0 → chosen singletons → v_0. Appending the two arcs through x gives an odd cycle, contributing 1 or more to the deletion formula for K_C. For t≥1 this gives K_C≥2^(t−1). Thus U has at most floor(log2 K_C)+3 singleton SCC vertices, including the two possible end singletons. Adding x to §1 yields

    |C| ≤ B(K_C)+5 floor(log2 K_C)+12.

Other SCCs have total core order ≤B(a). Exact budget superadditivity B(a)+B(K_C)≤B(a K_C) follows by concatenating the two extremizing 3/4-block cores. Since a≥1,

    |core(T)| ≤ B(k)+5 floor(log2 k)+12.

For an arbitrary induced pair A⊂T of positive total gain 2K, at least one omitted x belongs to core(T); otherwise H would not change. Its deletion gain 2k is positive and ≤2K (monotonicity), so the bound applies with K. Intersect A with core(T) exactly as in S134; discarded singleton SCCs remain singleton after induced deletion, so both endpoint counts and inclusion are preserved. This proves the logarithmic actual-pair kernel.

## 3. Polynomial endpoint, from the same physical triangle

For any tournament V and m marked vertices X, every Hamilton path determines an order of X and a partition of the unmarked vertices into m+1 consecutive segments (empty permitted). For any fixed partition into sets B_i, product H(V[B_i])≤H(V−X): each OCF packing on each part combines uniquely to one global packing of equal weight, by disjointness. Drop only the arc-compatibility conditions at marked endpoints. This proves the exact simple bound

    H(V) ≤ m! (m+1)^|V−X| H(V−X).

Apply to V=core(U), X=intersection of {u,v} with that core. The unmarked size is ≤B(K_C)+4 floor(log2 K_C)+6 by §1, and H(V−X)≤H(U−{u,v})≤K_C. As m≤2,

    H(U) ≤ 2 · 3^[B(K_C)+4 floor(log2 K_C)+6] K_C.

Multiply by a to get the old endpoint of a one-vertex insertion. For a many-vertex induced extension take the FIRST positive insertion in any order (its old H is still H(A), all previous steps neutral); its k≤K. The displayed expression is monotone in K, giving the stated bound. Since B(K)≤3 log_3 K, this implies the polynomial fence with exponent κ. It does not promote the upper bound to an attainable endpoint.

Consequently any positive gap at starting height h needs K≥(h/(2·3^6))^(1/κ). In a dyadic shell [Y,2Y], successive distinct induced counts have gap at least a positive constant times Y^(1/κ); hence O(Y^(1−1/κ)) counts. Summing dyadically gives the stated O(X^(1−1/κ)) nested-ray bound. The same holds for finitely many nested rays, still not arbitrary branching or reencoding.

## 4. Exact checks, relations, and boundary

34,888 actual tournaments: every orientation n3..6 (33,864), and 256 deterministic controls each n7..10. Independent subset Hamilton DP computed H of all subsets; 191,326 positive deletion steps checked against the new and old actual-core bounds and polynomial endpoint. 144,588 strong marked deletion steps also checked the selected crossing pair, B's singleton order, trimmed word length, cyclic flank sizes and parent-core bound. Reachability closure determines SCCs. In larger random controls use LCG 1664525x+1013904223 mod2^32, initial193, fixed upper triangle for n7,8, high byte bit for n9,10. Exact controls corroborate the symbolic proof, not extrapolation. Small gains still use the min(2K+2, ...); no new enumeration of gain6/8 endpoint sets here.

Three archive joins:
- S124 even-path circulation and transitive-pair polynomial: the residual word survives deleting W; the two true flanks are now recovered by odd-subset marked paths, not discarded as neutral without proof.
- S133 exact 3/4-block core budget: its superadditivity combines outside and locally affected SCCs without charging the full core twice.
- S69 connected parity seam / S202 forward sector: selecting actual first/last SCC ports is the graph analog of preserving the correct connected crossing after quotienting. No theorem about arbitrary two-port arithmetic mergers follows.

Peer S203 growing-defect core bound and S175 quotient-role tariff price the number of genuine marked interactions. Peer [S234 strong oriented missing-pair subdivision](https://github.com/eliottcassidy2000/each-problem/commit/3cb8e4395642a373749182b632dba8182e0033f8) is a sharp contrast: missing pairs destroy the singleton-transitive and triangle arguments and permit fixed-count strong graphs of arbitrary size. The logarithmic kernel is specific to tournaments. General Chan–Pak coverage remains open; this strengthens the necessary reencoding condition substantially.
