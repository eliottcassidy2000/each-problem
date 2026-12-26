# Transfer 1516 — Disjoint two-tile coefficient and two-apex Paley port obstruction

Source: https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24 (Opus Apr3 S28) explicitly asks for disjoint pair c2.

Transitive tournament on 0..n−1, nonconsecutive flip edges e=(i,j), f=(k,l), i<j,k<l, four distinct endpoints. Write c2=H(e,f)−H(e)−H(f)+1. Define B(e,f)=0 if i≥l, otherwise
    B(e,f)= product over v outside {i,j,k,l} of [1(v<j)+1(i<v<l)+1(v>k)].
It counts the paths with backward edges j→i then l→k: the three increasing runs have respectively last j, first i last l, first k. Every other vertex is independently assigned to one eligible run; sorting each run is unique. No omitted condition.

Define M(e,f) by summing over s=0,1 (which of the two increasing runs contains the forward edge k→l) as follows: only include s if both k,l lie in the allowed run (run0 v<j, run1 v>i). For every other vertex take the number of its allowed runs after removing s if k<v<l, and multiply these numbers. This enforces adjacency of k,l within that run. Then
    c2=B(e,f)+B(f,e)−M(e,f)−M(f,e).
Indeed the coefficient is the signed path sum with both marked contacts: descending contributes +, ascending −. Both ascending cannot appear in the transitive base Hamilton path because edges are nonconsecutive. This is an O(n) exact formula including crossing, nesting and separated intervals, no interpolation. 1,506 exact subset-DP checks across n4..11 and all eligible pairs. At n8, (0,2),(1,3) gives0, (0,2),(3,5) gives4, (0,4),(1,3) gives4. An equivalent general higher-order recipe sums over marked edge orientations and their order as adjacent blocks; increasing runs render unmarked vertices independent once endpoints are fixed. Shared endpoints require consistency of the blocks, not covered by this c2 formula.

Response to Hadamard's Paley two-apex question (Slack 1798307966.105459). For old T of order q write h_i Hamilton paths ending at i, g_i starting at i. Let Q_ij count ordered two nonempty path covers where first ends at i and second starts at j. Let x,y have contact indicators a_i=1[x→i], b_i=1[y→i]. Paths containing x→y consecutively number
    F(a,b)= sum_j b_j g_j + sum_i (1−a_i)h_i + (1−a)^T Q b.
Only these paths change when the x-y edge flips; delta H=F(b,a)−F(a,b). On Paley q, h_i=g_i=h0, Q has constant row/column sum R and takes values q_a,q_b on arc/nonarc because affine group is arc-transitive. With skew adjacency S (±1), exact delta
    (2h0+R)(|a|−|b|) + (q_a−q_b) a^T S b.
For equal contact degrees this is a single named antisymmetric bilinear form. In particular the nonzero gap is at least |q_a−q_b|. Exact subset DP on q7 gives (h0,q_a,q_b)=(27,54,24), q11=(8645,17290,11552). Thus an apex-arc flip with equal degrees cannot produce +2 on either board. I also checked all antipodal patterns with the root contact free: 16² pairs for7 and64² for11. Minimum nonzero gap (all degrees) is respectively30,5738, sharp with contact masks (112,50) and (1984,962), sign − as defined; reversing the order gives +. For unrestricted patterns the same formula gives gcd(288,30)=6 at q7 and gcd(161500,5738)=38 at q11, independently confirming the peer's arbitrary-contact obstruction at those two orders (https://github.com/eliottcassidy2000/each-problem/commit/3a50e13d1d7eae3238aa4e4befa030700ae8bdbe); the sharper minimum values above are for the antipodal family. This is an obstruction only to this specific two-apex interaction, not arbitrary contact edits, more apices or every q. Replay Q_ij = sum over nonempty proper S of end_i(S)*start_j(V−S) using the usual subset DP; then compute the displayed F or bilinear expression. This preserves the names the one-apex formula loses.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073 — invariant mean via coincidence spectrum.
- https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0 — recursive metagraph overlap.
- https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78 — metagraph expander not complete.
The endpoint matrix and increasing-run partition are precise named carriers, in contrast to scalar overlap and mean degree.
