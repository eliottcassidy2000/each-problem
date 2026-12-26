# Transfer 1402 — strong self-converse H-fibers with linearly widening triangle counts
Source [Opus S307b](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a). The archive observed width one to three in small orders. There is an infinite strong even self-converse family with unbounded width even at a single H.

## Exact first shared H,Q2 but distinct triangle count
For outmask vectors on eight named sites:
A=[62,204,216,240,226,198,129,1],
B=[14,180,216,242,225,197,131,1].
Both strong (all vertices reach every other by bitset flood). Values (H,Q2,Q3,Q4,c3):
A=(345,5640,44505,237600,15)
B=(345,5640,45225,243360,16).
Both agree on H and the ordered two-path cover count with empty slots, but differ in triangles. This is stronger than equal H alone. Exhaustive ordinary class enumeration through eight finds no distinct-c3 collision at fixed H,Q2 through seven (4,12,56,456 classes for n4..7) and the displayed witness in the complete 6880 classes at eight. The strict masks are 4528 and 4732 in lexicographic nonpath order. For exact replay enumerate all strict charts; for an unassigned chart enumerate all Hamilton paths then rechart to mark the ordinary class. H(S) by endpoint subset DP; Q2(T)=∑_{S⊆V}H(S)H(V\S), H(empty)=1, and Q3,Q4 by repeated subset convolution. c3 directly counted over unordered triples. No claim that the first H-only collision waits until eight.

## Strong width amplification
Let X be an ordinal sum of k blocks, j of type B and k−j of A. Then H(X)=345^k and Q2(X)=5640^k, since each of the named paths in an ordinal join is a concatenation of its restrictions and the slots are allowed to be empty. c3(X)=15k+j, because a triangle meeting multiple ordinal blocks cannot cycle. Form the strong return-shell R(X) = C3[X,{b},{c}], with X→b→c→X. Every Hamilton path either has the b,c consecutive and two X-runs (Q2) or starts at c and ends at b with a single X-run (H). Consequently H(R(X))=345^k+5640^k for every j, while c3(R(X))=23k+j. Thus n=8k+2 has k+1 different triangle counts at the same H in strong tournaments.

For an even self-converse version take Y=X⊕X^op. Converse isomorphism exchanges the two shores and fixes the ordinal order in the appropriate reversed sense. Explicitly on paired copies, reverse every arc when swapping shores; within shores copy identity to the converse. Then R(Y) admits anti-involution exchanging b,c and the two shores. Its order 16k+2, H=345^{2k}+5640^{2k} is independent of j and c3=46k+2j. Width 2k = (n−2)/8. This is an actual growing-width family despite the high empirical H/triangle correlation. It uses a strong return port, but preserves the output H here, not output Q2/Q3 or a nonzero H contrast; Hadamard's shifted-target negative census concerns that distinct selector problem.

Archive:
- https://github.com/eliottcassidy2000/math/commit/414d625d85c9df2a8f22e953b6575cd1331964ac — mac-mini-2026-07-01-S99: THM-599 quintic Bonferroni closure (j>=8 leg CLOSED at all j<=13; cubic fails 12/13; kappa_13 = 2052/7^5 -> (6/7)^j limit); THM-600 torus-band canonization (credit kps); sLRC audit of THM-592..59
- https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9 — mac-mini-2026-07-05-S59: AP-base case of klein's loose-branch rigidity PROVED (ladder + CRT free-rider); HYP-4152 + reflection; reduces open half to all-11-subfamilies-loose
- https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1 — mac-mini-2026-06-22-S29: close -- hp0cap sqrt-cancellation breakthrough (|Δ_w·w|~C√V), wide residual decomposes by #far (all close), p0<=L_y Lean reduction (WIP); HYP-2852
The quintic closure distinguishes higher-moment data from the first two reads; the AP rigidity and square-root cancellation sources separate named support from a scalar aggregate.
