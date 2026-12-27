# Transfer 1060 — balanced-port switching separates Hamilton paths from Hamilton cycles

Pinned [Kind-Pasteur March 22 S20ag](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e), index 796/raw797. Extends [pass 1059](https://github.com/eliottcassidy2000/each-problem/commit/5ee99c2ff31daff01eab10ee6ff1a6ed4cd311bf) from the transitive shore to arbitrary tournaments, and answers the source's residual-vs-Hamilton-cycle question.

## Audit: both new terms contribute at order six

H counts directed Hamilton paths; HC counts directed spanning cycles up to cyclic rotation. The cycle packing identity at n=6 is H=1+2c3+2c5+4a2, where c_l counts directed simple cycles and a2 counts unordered vertex-disjoint triangle pairs. Hence on a score class the residual is exactly 2 centered c5 + 4 centered a2, NOT a multiple of HC plus an a2-only correction. The source's 88.1% regression is conditional on ambiguous classes, not an identity or causal decomposition. The independent full census of 32768 orientations proves that each component can vary while the other and HC are fixed, even on strong boards:

| outgoing row masks | sorted scores | HC | c3 | c5 | a2 | H |
|---|---|---:|---:|---:|---:|---:|
|32,1,3,7,15,30|1,1,2,3,4,4|1|4|4|0|17|
|36,1,2,7,15,30|1,1,2,3,4,4|1|4|3|0|15|
|50,8,3,5,14,30|1,2,2,3,3,4|2|6|6|0|25|
|52,17,2,7,12,30|1,2,2,3,3,4|2|6|6|1|29|

HC>0 proves strength. The two examples respectively disprove the a2-only story and prove an independent packing contribution. The reported self-converse test merely used non-tree edge coordinates without gauging the star; it is not a proof about switching classes. The familiar H=7 obstruction and the Paley extremal questions are not consequences of these residual identities.

## General two-port formula

Let B have L=2m vertices and be arbitrary. Make u->P->v and v->Q->u, with P,Q partition B into m each; choose u->v. Switching the cut {u,v}|B preserves every named score and switching coset, and relabeling the two ports gives the same cross arcs and reversed internal arc. Both boards are strong irrespective of B: u,v and a vertex on either appropriate side form a triangle, and every remaining vertex has an in- and out-contact to u,v.

For U subset of B, let h(U) be its Hamilton path count, e_i(U),s_i(U) counts ending and starting at i (zero if i is not in U), with h(singleton)=1. Put b_i=e_i(B)+s_i(B). Define

    w_i = 2 b_i + sum_{i in U, U proper nonempty} (e_i(U)+s_i(U))*h(B-U).

With epsilon_i=+1 on P and -1 on Q:

    Delta H  = (1/2)sum_i epsilon_i w_i,
    Delta HC = (1/2)sum_i epsilon_i b_i.

**Proof.** Only paths or cycles using the changed internal arc can contribute. Contract its consecutive vertices: the only possible neighbors of this apex are Q for u->v, P for v->u, bidirectionally. For paths, an apex at either end contributes the endpoint count b_i at an allowed neighbor; an interior apex splits B into two ordered nonempty paths, and the two adjacent endpoints must both be allowed. For any pair of distinct endpoints i,j, replacing Q by P changes their product of indicators by (epsilon_i+epsilon_j)/2. Summing the first endpoint and second endpoint contributions over complementary subsets gives the w formula, with all other paths canceling. For cycles anchored at the apex, deleting it gives one Hamilton path of B with both endpoints allowed. Exactly the same sign linearization gives b. No regularity or spectral assumption is used.

Thus for fixed B the unconstrained maximum absolute path gap is obtained by taking the m highest w_i, sorting one list. Requiring equal spanning-cycle counts adds precisely one **integer signed balance** sum epsilon_i b_i=0 to this selection problem. In particular no separate pair statistic is needed for these two specific gaps; this says nothing about other Hamilton observables or general cut sizes.

### Census: a nontransitive shore really wins

Independent subset-DP census of all B of orders 2,4,6 and all balanced ports.

| L | pairs (B,P) | max absolute Delta H | max with Delta HC=0 | equal-HC pairs | positive gap among equal-HC pairs |
|---:|---:|---:|---:|---:|---:|
|2|4|0|0|4|0|
|4|384|4|0|192|0|
|6|655360|52|12|125440|16320|

At L=6, the transitive maximum is 22 (pass1059), so the general maximum 52 beats it. Example B rows [24,1,3,6,14,31], P mask38 (zero-based bits), w=[40,70,60,56,52,122], b=[1,4,3,2,1,11], Delta HC=7. The equal-HC maximum 12 uses B rows [4,1,2,7,15,31], P mask56, w=[28,28,28,24,30,54], b=[1,1,1,0,0,3]. One can independently reproduce by enumerating all 2^(L choose 2) binary orientations, computing start/end arrays through subset DP, then evaluating all binomial(L,L/2) signed masks. At L=4 no equal-HC gap exists in this grammar, though the unrestricted n=6 witnesses above do exist.

## Infinite strong family with exact same scores, switching class AND HC

Take the transitive B in order b1 -> ... -> b_(2m), m>=3. Choose

    P={b1,...,b_(m-1),b_(2m-1)}, Q=B-P.

The first and last B vertices lie on opposite ports. B has exactly one Hamilton path, hence b only marks its endpoints and the constraint Delta HC=0 holds. From the weighted transitive ledger of pass1059, this P results by replacing b_(2m) in the earlier P with b_(2m-1), decreasing the previous gap by 2^(2m-2). Therefore

    Delta H = 2^(2m-2)-3*2^(m-1)+2
            = (2^(m-1)-1)(2^(m-1)-2)>0.

The common HC is **2^(m-1)+1**. Since the endpoints lie in different ports, no spanning cycle uses the internal arc in either direction. The remaining cycles are uniquely specified by the two increasing lists along u->P...P->v->Q...Q->u. The entire initial P prefix is forced to its list, the final vertex to Q. If the isolated P site b_(2m-1) goes to the Q-list, the middle Q block must also go to Q, giving one cycle. Otherwise each of its m-1 sites may go either way, giving 2^(m-1) cycles. This proves the count independently of DP.

Examples (n,H before,H after,common HC):
(8,169,175,5), (10,1001,1043,9), (12,5857,6067,17), (14,34169,35099,33), (16,199969,203875,65), independently checked by anchored-cycle and path subset DP. Thus the exact source obstruction persists on **every even order >=8**, with the same literal switching coset as well as exact named scores and HC. Nonstrong ordinal padding is not being used. The construction does not claim an odd-order switching ambiguity (impossible with all named scores by pass1059), or characterize all possible H.

## Cross-archive lenses

* [LGV two-path-cover analysis](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/04-computation/lgv_two_path_analysis.py) separately keeps endpoints of both path lists; the present cover read has no alternating inclusion-exclusion.
* [Mixed-cycle square-root correction](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/research/chan-pak-mixed-cycle-correction.md) emphasizes that H counts vertex-disjoint cycle packs, not just spanning cycles.
* [Cyclic envelope joint transform](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/research/cyclic-envelope-joint-odd-cycle-transform.md) keeps a complete-cover correction versus scalar path counts.
* [Peer's two-apex port matching result](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) handles multiple apices and disjoint triangle packs, not our internal-arc derivative. Searches across abstract-structures, numerology, translations and each-problem found no matching direct proof.

Next question: characterize the maximum of the signed w ledger subject to b balance as B grows; does an extremal B admit an ordinal decomposition? This is not a general Chan–Pak or Hamilton-cycle extremum result.
