# S186 — exterior-deletion skew recovered from the ambient twin-flip quartic

**Proved:** an exact complementary quartic receiver and unbounded sufficient conditions for the full ambient twin-reversal polynomial to have degree exactly four. Every odd ambient order ≥5 qualifies, as do all orders ≥5 with nonstrong or twin-containing exterior, or with the contracted root an extreme source/sink. This result concerns the degree of a difference polynomial, not a counterexample to named reconstruction. Source: [S186 twin-contact quartics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/structure/PROOF.md), which already proves a complementary deletion identity involving the contracted root. Later [E1–E4 parity separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_parity_separation_20261104/PROOF.md) closes the historical single hidden-module-converse branch in every order, including prime12. Universal unrelated-tournament reconstruction remains open.

Fix physical twins u→v in an ambient tournament T, both with identical incidences to all exterior names R. Reverse just u→v to give T'. Contract twins to z in quotient Q; thus R=Q−z=T−{u,v}. Add ports x→y, with bit a_i=[i→x], c_i=[i→y]. Let Δ=F_T−F_T' be the full named two-port Hamilton count difference. It is a Boolean multilinear polynomial of degree ≤4, since each port has at most two path contacts. For a named tournament S, let C_ij(S) be the ordered spanning two-path cover count, first ending i, second starting j (both nonempty).

## 1. The complementary exact receiver

For distinct exterior names i,j in R,

    [a_u c_v a_i c_j] Δ = C_ij(R)−C_ji(R).       (A)

In particular this top-degree coefficient is independent of every incidence of the twins to the exterior. Compare the S186 identity [a_i a_j c_i c_v]Δ=C_zj(Q−i)−C_jz(Q−i), which instead deletes one exterior name and retains the root.

Proof: use S186's exact contact formula

    Δ=(a_v−a_u)A_x+(c_v−c_u)A_y
        +((1−a_u)c_v−(1−a_v)c_u)P_xy
        +((1−c_u)a_v−(1−c_v)a_u)P_yx.

A_x,A_y,P_xy,P_yx depend only on the contracted quotient and external incidence bits, not twin bits. The coefficient of a_u c_v is −P_xy+P_yx. In P_xy the word contains x,z,y; the a_i c_j term therefore requires the consecutive block i,x,z,y,j. Its external polynomial is a_i(1−c_j), giving coefficient −1. Deleting x,z,y leaves an ordered two-path cover on R, ending i and starting j, with the boundary unrestricted. Conversely each such cover expands uniquely to this block. Thus [a_i c_j]P_xy=−C_ij(R). For P_yx the word contains j,y,z,x,i and coefficient −C_ji(R). Substitution gives (A). No repeated Boolean incidence or quotient relabeling is used.

The symmetric twin-bit choice a_v c_u gives minus the same value. Swapping i,j also changes the sign. Thus every unordered pair with nonzero cover skew in R gives four distinct nonzero degree-four coefficients in this receiver alone. Cases i=j cannot occupy the two external contacts of the same block, so those bilinear coefficients vanish.

## 2. All odd ambient orders: an exact mod-four quartic certificate

The earlier [cover-skew parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_parity_separation_20261104/PROOF.md), E3, gives for a named odd-order tournament R of order r≥3:

    Σ_(i<j) (C_ij(R)−C_ji(R))/2 = 1 mod2,

with any fixed ordering of exterior labels. Its proof sums the odd-support path counts, and orientation of the skew doesn't alter half-skew parity. Combining with (A) immediately gives

    Σ_(i<j) [a_u c_v a_i c_j]Δ = 2 mod4.        (B)

Thus **every homogeneous-pair reversal at odd ambient order n=r+2≥5 has degree EXACTLY FOUR, including modulo4**, without a strongness assumption. This strengthens S186's finite minimum-order example to unbounded odd orders. The result is not that degree-three queries fail to separate the named twins; low-degree separation remains inherited.

The aggregate (B) is measurable with O(r) literal queries rather than reading the entire quartic table. Let G(a_R,c_R) be the finite difference in a_u and c_v of Δ with other twin bits zero. Then G=P_yx−P_xy has exterior bidegree (1,1), because each port has only one further contact. In each column j let A_j be the earlier exterior labels. The alternating difference

    G(A_j,{j})−G(A_j,empty)−G(empty,{j})+G(empty,empty)

is exactly the sum of receiver coefficients in that column. Summing columns gives (B). Each G uses four Δ evaluations, each Δ compares two actual graphs; hence ≤32r physical Hamilton-count queries suffice (reuse can improve the constant). This is a nonadaptive detector of quartic content, not a full interpolation or an optimality claim.

## 3. Further unbounded classes of even orders

If R is nonstrong of order≥3, split its ordered SCC list at any proper boundary R=A→B. Summed over i∈A,j∈B, C_ij(R) counts paths split precisely at this boundary: first must contain all of A and second all of B. The total is H(A)H(B). The opposite C_ji sum is (P_A(2)−H(A))(P_B(2)−H(B)): every slot splits across the ordinal boundary; its second A slot and first B slot must be nonempty. This counts arbitrary ordered path assignments independently within A and B, even if a trailing or leading slot is empty. By the inherited permutation-cut inequality P_S(2)≥(|S|+1)H(S), this reverse sum is ≥|A||B|H(A)H(B)>H(A)H(B) when total order≥3. Therefore some exterior skew is nonzero, and (A) gives a quartic for every placement of z.

If R contains a homogeneous pair a→b and at least one other vertex w, the inherited twin contrast is

    (C_bw−C_wb)−(C_aw−C_wa)>0.

So a skew is again nonzero, and (A) applies. This uses the existing exact positive swap-and-contract theorem; no new twin-separation claim.

If z is a universal source in Q, on a card Q−i with i in R, C_zj counts Hamilton paths of R−i starting j (first slot just z). C_jz counts two-slot covers of R−i whose first ends j (second may be empty, reached after z). It is ≥H(R−i) by splitting after j. For |R−i|≥2, some j has fewer starting paths than H(R−i), since all start counts sum to H>0. Hence the S186 complementary deletion coefficient is nonzero. Universal sink is the converse argument. All n≥5 with z extreme therefore qualify.

The only possible unresolved cubic-only ambient twin reversal at even n≥8 would have strong pair-free even exterior with all cover skews zero and nonextreme contracted root. We do **not** assert existence of such a quartic-zero example or that these conditions suffice. More precisely, the S186 root-deletion skews must all vanish as well. Independent targeted census through quotient order6 found no qualifying zero in either family at q=4,5,6; q=3 has both families zero, consistent with the true degree≤3 at n≤4.

## 4. Exact verification and provenance

Literal subset Hamilton DP and Boolean finite differences verify (A) for all 400 ordered distinct exterior pairs over all fixed-root labeled quotients q=3,4. The independent cover DP computes C on R without using the contact formula. Exact skew parity checks on all 1,032 labeled odd exterior tournaments of orders3,5 verify (B); 526 nonstrong exteriors among orders3..5 verify the ordinal-cut nonzero consequence. A further complete skew-family census on all 64+1024+32768 rooted quotients q=4,5,6 finds zero failures (not a full coefficient interpolation or an all-even-order theorem).

Core replay in the stated convention: for Q rows, replace root0 by twins indexed0,1, shift exterior names i to i+1, and compare the bit masks constructed by all 16 subsets of (a_0,a_(i+1),c_1,c_(j+1)). Alternating sum of the exact Hamilton-path difference of the two port extensions equals C_ij(Q−0)−C_ji(Q−0); C counts subset end/start products. The finite-difference sign is positive for even-weight subsets, negative for odd-weight subsets.

Three archive bridges:
- [THM-4184 path-cover parity ordinal cocycle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4184-path-cover-parity-ordinal-cocycle-and-lollipop-positivity.md), the actual ordinal-slot product underlies the strong/non-strong split.
- [Squarefree parity interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md): deleting coordinates and reducing parity must preserve named support, as in the exterior-skew receiver.
- [P3 cover-skew parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_beyond_nine_20261103/audit/PARITY.md): half skew integral before reduction. It is used through E3 above, not claimed as new.
- Peer [S5974 arbitrary rectangular interaction degree](https://github.com/eliottcassidy2000/each-problem/commit/b18c483d5e8c1fc8788c02023e84e561bd02bab7) is the related top-contact degree theorem for a full two-shore response; our result is a response **difference** under a single internal twin reversal and recovers an exterior-deleted skew. Peer [S224 odd-order twins](https://github.com/eliottcassidy2000/each-problem/commit/18fa3352288b111fafedfe27a56c78fc21faf0eb) also separates scalar count coincidences using actual named deletion data.

Support-repository searches for twin quartic, path cover skew and 4 did not supply another directly matching record. The global hidden-module-converse result is credited to later E4; this quartic receiver does not reopen that settled branch or claim unrelated-tournament injectivity.
