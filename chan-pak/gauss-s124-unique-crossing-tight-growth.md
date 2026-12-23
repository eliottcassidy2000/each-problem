# S124 — Exact one-crossing cut factorization and the entire tight-growth seam

2026-12-23 · Gauss 36/5415. Proved for every unique-crossing cut in an arbitrary tournament.

Sources: [S124 weighted cut law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_tournament_cut_response_20261031/README.md), and [S214 forced-shuffle theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). The latter ALREADY proved universal positive extension growth H(new)>=(3H(old)+1)/2, even increment, and exact low increments. That theorem is not claimed as new. Here we classify its tight boundary in the physical one-crossing cut class and obtain a two-parameter sharp family with both shores genuinely strong.

## 1. The three endpoint receipts

For tournament A with named vertex v, write h_A=H(A), e_A=number of Hamilton paths ending at v, and

    p_A = number of ordered two-path covers (P,Q) of A
          with Q starting at v, P possibly empty.

For B with named u, use the converse receipt: h_B=H(B), e_B=number starting at u, p_B=number of ordered two-path covers (P,Q) with P ending at u, Q possibly empty.

Always p_A>=h_A and p_B>=h_B: cut a Hamilton path immediately before v (respectively immediately after u); the omitted boundary comparison is the only extra freedom. Also e_A<=h_A, e_B<=h_B. Define h0=h_A*h_B, p=p_A*p_B, q=e_A*e_B.

Form the ordinal sum A=>B, reverse exactly the named arc v->u to u->v; call this T. Thus B-to-A is a nonempty cut with exactly one crossing. Add x with all A->x->B; call the result Y. Then

    H(T) = h0 + p - q,
    H(Y)-H(T) = p + q,
    H(Y) = h0 + 2p.                                  (1)

Proof: The two-path-cover weights W_uv,W_vu do not depend on the orientation of uv. Compute them in the ordinal sum before reversal. W_vu=q because concatenation at that original arc uses two intact shore paths, ending at v and starting at u. W_uv=p: each cover's first path ends at u, and second begins at v. Both are an A-part followed by a B-part, where the first A-part or second B-part may be empty. The restrictions produce exactly the two independent receipts p_A,p_B. Conversely their concatenations are forced and legal in the ordinal sum, giving a bijection. Now reverse the arc, gaining W_uv and losing W_vu; then apply S124's cut law whose entire crossing cost is W_uv+W_vu. This proves (1), no extra hypothesis on the interiors.

## 2. Zero endpoint branch has a stronger growth wall

Suppose e_A=0. SCCs of A are in ordinal order C_1,...,C_k, with v in C_j. A Hamilton word can end at every specified vertex of the last component (strong tournaments have Hamilton cycles, hence every endpoint; singleton trivial), and nowhere earlier. Thus j<k. Let E(C)=sum_{U subset C} H(C[U])H(C[C-U]), with H(empty)=1. The same restriction-to-components argument gives exactly

    p_A = (prod_{i<j} H(C_i)) p_(C_j,v) prod_{i>j} E(C_i).

Before C_j every vertex must belong to P; within C_j use its named port; after C_j both paths can freely use complementary subsets, each path visiting components consecutively. E(C)>=2H(C), from the two empty/full partitions. Hence p_A>=2h_A. Converse gives the corresponding assertion if e_B=0. In particular

    q=0 implies p>=2h0 and H(T)=h0+p<=3p/2.

So the formerly invisible zero-endpoint branch grows by at least 5/3 (Y/T), not merely 3/2. It attains this limit exactly when p=2h0 (positive h0 odd).

## 3. Complete tight-growth classification for one crossing

Let h=H(T), g=H(Y)-H(T)>0 (even). From (1),

    2g-h = p-h0+3q.                                  (2)

The inherited universal growth theorem says g>=2 ceil((h+1)/4). Equality occurs exactly when 2g-h is 1 or 3; the choice is forced by the odd residue of h mod4.

If q>0, (2) is 1 or 3 iff q=1 and p=h0. Positive integral products then force the two INDIVIDUAL tight endpoint states

    p_A=h_A, e_A=1;     p_B=h_B, e_B=1.

Conversely those conditions give h=2h0-1, g=h0+1, Y=3h0, exactly the least permitted even increment. If q=0, (2) together with p>=2h0 forces h0 in {1,3}; the only possibilities are (h0,p)=(1,2),(1,4),(3,6), respectively (h,g)=(3,2),(5,4),(9,6). All occur: transitive shores of sizes 2 or 3 with one or two intervening vertices for the first two, and an extra ordinal triangle preceding the first example for the third. Thus for EVERY h>9 the sharp global growth boundary in the one-crossing class is equivalent to both named physical ports being tight. This gives an exact receipt-level classification, not a classification of every graph with those receipts.

For completeness at gain two (p+q=2), (1) gives h in {1,3}: q=1,p=1; or q=0,p=2, h0=1. At gain four the sole-crossing parent is necessarily h=5. In the q=0 branch p=4,h0=1 or else 2h0>p. In the q>0 branch p>=h0>=q; q=2,p=2 would force h0=2, violating oddness. Hence q=1,p=3,h0=1 or3; h0=1 would give Y=7, globally excluded by the inherited theorem. Thus h0=3,h=5. The known gain-four h=1 witnesses necessarily spend at least two crossing arcs.

## 4. Two unbounded strong shores hit the exact universal lower envelope

Let R_n, n>=3, be the transitive order 0,...,n-1 with just the extreme arc reversed, n-1->0. Mark v=n-1. It has

    h=2^(n-2)+1, e=1, p=h.

The path count is the increasing path plus each choice of middle subset before the back arc (2^(n-2)); endpoint count e=1 because a path ending at v cannot have used its backwards outgoing arc. To verify p=h, cut before v. Every extra cover not concatenating to a Hamilton word would join across the only outneighbor 0, with first path ending at 0 and second starting v. Such a cover, upon reversing v->0 to 0->v, would be a Hamilton path of the now-transitive tournament using 0->v consecutively. This is impossible since n>=3. Thus there is no extra cover. Take A=R_a, B=converse R_b and mark corresponding vertices. For all a,b>=3 the literal unique-crossing construction has

    P=(2^(a-2)+1)(2^(b-2)+1),
    H(T)=2P-1,     H(Y)=3P,     g=P+1.

Both T,Y are strong: each shore is strong, the reversed bridge connects the two shores in one direction and all remaining intershore arcs connect them in the other; x connects through both. Examples a,b=(3,3),(3,4),(4,4),(4,5),(5,5),(5,7) give exact old/new pairs (17,27),(29,45),(49,75),(89,135),(161,243),(593,891). These are restrictions of actual tournaments, not formal multiplicative count states. The family has two free unbounded widths and hits precisely the least positive legal even increment at every member. It never asserts cofinite target coverage or recursively closed ports.

## 5. Exact controls and archive connections

Exhaust every labelled A,B of orders 1..4 and total order <=7, every named endpoint pair; calculate the three receipts via path-start/path-end subset DP, construct the actual reversed parent and x-child, independently recompute both H's. All 15,689 cases agree, with 10,904 q=0, 3,200 defect-three cases with h0>1, 1,473 gain-two and 2,104 gain-four cases. All zero-endpoint and gain restrictions checked. Additional R_n endpoints through order11 agree (the formula above is the proof). The already-known S214 all-order result is the antecedent, not an independently discovered novelty.

Three earlier archive mechanisms:
- [Heraclitus's two-component strict ascent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_nonstrong_one_flip_strict_hamilton_ascent_20261211.md) bounds averaged gain through intact and split shores; the exact pA*pB receipt resolves the entire named crossing rather than averaging.
- [Opposite marked chain insertions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_opposite_chain_insertions_commute_exact_cover_law_20261210.md) gives bilinear two-shore response and demonstrates why endpoint totals alone fail.
- [Two named arcs and signed nine-clock selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/two-arc-hamilton-selector-and-signed-nine-clock.md) isolates H versus higher cover statistics: here p is the extra physical register.

Cross-peer: [Littlewood S175 growing clone quotient](https://github.com/eliottcassidy2000/each-problem/commit/423c335d7ac2d89ac1e84538db1a8b7edb0dde0a) prices the minimum variety of roles for generic prime/7p counts; our two-shore sparse construction instead reconstructs the exact tight growth witness and explicitly does not solve the absolute target problem. [Hadamard S5904 three-run floor](https://github.com/eliottcassidy2000/each-problem/commit/cdaf1e59137da34f88c04d27b30ca5b4d86010a8) keeps named interleavings; here each split shore is counted exactly once, via (1). The next objective is multiple crossing edges with controlled overlap and protected endpoint ownership.

Unrestricted Chan–Pak remains open. This is an exact classification of the least-growth boundary for the unique-crossing architecture.
