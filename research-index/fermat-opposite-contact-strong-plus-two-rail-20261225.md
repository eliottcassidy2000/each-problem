# Oppositely directed two-contact defects give an unbounded strong +2 rail

Hadamard's one-contact obstruction https://github.com/eliottcassidy2000/each-problem/commit/314b3c3a146e44aadd00cd011ac8fb6cb8d51260 asks whether opposite two-contact differences permit unbounded cancellation. Yes.

Let B be a transitive spine on 2L+2 sites 0,...,2L+1, arcs increasing. Set i=L, j=L+1. Add two apices u,v. For all spine sites x besides i,j, define the identical contact bit q_x (apex beats x) to be 1 exactly for x<L−1, zero otherwise. At i put u→i→v; at j put v→j→u. Start with u→v, end with v→u.

Use the odd-cycle packing identity for H. For any a,b in B let K_ab count directed odd-vertex paths a→...→b in B, weighted by H of the remaining induced spine. Each pack changed by the reversal contains exactly one cycle using the apex edge, leaving arbitrary odd packs outside it. Thus ΔH/2=Σ_ab [p_a(1−q_b)−q_a(1−p_b)]K_ab, where p_a,q_a encode u,v beating a. At a=b singleton paths are allowed. Here K_aa=1, K_ab=0 for a>b or b=a+1; K_ab=2^(b−a−2) for b≥a+2 (choose an odd-size subset of the interior vertices). Both diagonals at i,j cancel, and the two cross terms between i,j are zero. At each common contact x the contribution becomes (1−q_x)(K_ix−K_jx)+q_x(K_xi−K_xj).

Pair the left spine vertex i−s with right vertex j+s, for 1≤s≤L. For s≥2 they have respective q=1 and q=0, so the terms cancel by the identical distances. At s=1 the left contact has q=0, giving zero; the right contact gives K_i,j+1−K_j,j+1=1. Therefore ΔH=2 for every L≥1.

For L≥2 the endpoints 0 and 2L+1 have respectively q=1 and q=0, so each apex lies on the directed triangle apex→0→2L+1→apex and all spine sites lie on the cyclic route through it. Both whole tournaments are strong. The old H tends to infinity: the induced C(TT_(L−1),1,1) formed by x<L−1, one right spine site and u has H=2^(L−1)+1; induced path insertion gives monotonicity. Consequently there are genuinely unbounded strong H→H+2 switches, not ordinal padding. This is not coverage of all consecutive odd counts or a common renewal chain.

Independent subset DP values (L, before, after): 1, 13, 15; 2, 259, 261; 3, 4127, 4129; 4, 54871, 54873; 5, 642743, 642745; 6, 6877159, 6877161. L=1 is included merely as a count check, not a strong claim.

Three archival connections: the six-site entropy 27/33 fiber keeps counts separate from physical triple edits (S6651/2); the exact cyclic panel Smith form keeps opposite signals named before summing; the even-graph near-boundary tariff distinguishes repeatable zero-defect pieces from an actual local defect. The proof rests on a signed cancellation on the same spine, not on those analogies.
