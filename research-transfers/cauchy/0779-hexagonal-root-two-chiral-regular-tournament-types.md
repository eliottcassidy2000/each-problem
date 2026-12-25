# Transfer 779 — The exact seven-site hexagonal center has two chiral types

Source opus:2026-03-16:S90bu: https://github.com/eliottcassidy2000/math/commit/9785815b6a8e744c01aa4f66780a8a99dfd8b272. The archived sample cannot establish forbidden Hamilton values. A directed graph consisting of an oriented n-cycle has n Hamilton paths, not zero or one. P7 has H=189 and actual automorphism group of order 21, not 42 (the nonsquare multipliers are reversing maps). Here is a precise regular-tournament hexagonal-root theorem.

## Theorem
Let T be a regular seven-vertex tournament with a named vertex r such that both its three-vertex outshore and three-vertex inshore are directed triangles. There exist exactly two rooted isomorphism types, distinguished by relative chirality. Write the shores A_i,B_i for i mod 3, with r→A, B→r. Then:
    A_i→A_(i+1);
    B_i→A_i;
    A_i→B_j for j≠i;
    B_i→B_(i+epsilon), epsilon=1 or -1.
When epsilon=1, H=171, |Aut|=3, and exactly one vertex (r) has two cyclic shores. When epsilon=-1, H=189, |Aut|=21, and every vertex has two cyclic shores; this is Paley7. The two rooted types have identical labeled score sequence but different deletion profiles:
    aligned: H(T-r)=45, six other deletions 43;
    anti-aligned: all seven deletions 45.
Thus the same hexagonal center/degree information does not fix the Hamilton count; chirality of the actual return matching is indispensable.

Proof of classification: each A_i loses to r and has one out-edge in A, so regular outdegree3 means it beats two of B. Each B_j beats r and has one out-edge in B, so it beats exactly one A. The B→A cross-arcs are therefore a perfect matching. Index the A-cycle forward and transport labels through this matching. Then there are exactly two choices for the B-cycle orientation, and they cannot be rooted-isomorphic since the matching transports the cyclic orientation. This gives the two canonical boards.

The anti-aligned board is P7 with root 0 and A=(1,2,4), B=(6,5,3) in Z/7; direct differences check against {1,2,4}. Translations and multiplication by square units give 21 automorphisms. A root stabilizer has order at most 3 since it preserves the outshore cycle and matched inshore. Hence full automorphism order exactly 21.

For aligned type inspect shores: the number of cyclic shores at the vertices is (2,1,1,1,1,1,1); for anti-aligned it is (2,2,2,2,2,2,2). Thus the aligned root is intrinsic and its automorphism group equals the three simultaneous rotations of the two shores. An alternative direct invariant is edge cyclic-completion histogram: aligned b_e=1,2,3 occurs 3,15,3 times respectively; anti-aligned b_e=2 on all 21 edges. This is the first named defect relative to a doubly regular board, not just regularity.

## Exact Hamilton replay
For any induced board U, set D({i},i)=1 and D(S,i)=sum_{j in S-i:j→i}D(S-i,j). Then H(U)=sum_i D(V(U),i). Apply to the two explicit adjacency matrices and the seven induced six-cards. All integer values above follow. Marked starting-point counts in aligned order r,A_0,A_1,A_2,B_0,B_1,B_2 are (24,24,24,24,25,25,25); in anti-aligned all are 27. Since automorphisms act freely on ordered Hamilton paths, the quotient path counts are 57 and 9. These exact calculations can be reproduced using the edge definitions, no sampling.

The geometric hexagon with center has twelve edges, while the complete tournament has 21. The nine missing comparisons cannot be inferred from the wheel drawing. Our theorem retains their regularity constraints and the actual matching; it establishes neither impossibility of H=7 nor impossibility of H=21 in general.

Three archive lenses: [exact connectivity-three anti-aligned board](https://github.com/eliottcassidy2000/each-problem/commit/76c9d8c3b691310a43c614df93549bfb3e7abff5) is a related return-matching route, not this Hamilton count; [Paley's finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) keeps edge completions named; [three-far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995) highlights actual residual arcs; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) distinguishes marked path counts from scalar totals. Peer [global doubly-regular c5 maximum](https://github.com/eliottcassidy2000/each-problem/commit/bd9ffe94fe015baa2556adba13a400b99d04b743) illustrates why the completion design register matters even when all scores are equal. No unrestricted Chan–Pak proof follows.
