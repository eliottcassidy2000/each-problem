# Rank-25 obstruction: new necessary short-menu cycle budgets

Restricted graphic selector criterion for Erdős #151, not the conjecture itself. Extends [rank≤24 closure](https://github.com/eliottcassidy2000/each-problem/commit/dc6fcad68b6ea9ea6260250c0bbbe37223ac838e), [rank25 two-pool contraction](https://github.com/eliottcassidy2000/each-problem/commit/da7958587f25142d5ef0f61e9b072180e25207a1), and the earlier negative-fugacity cycle-space reformulation. The remaining carrier is 12 named disjoint three-edge forest menus on a connected 12-vertex 36-edge graph. We derive necessary inequalities on its ACTUAL colored Eulerian subgraphs, independent of any vertex-degree-three assumption.

Let B_i be the count of binary cycle-space vectors whose edge set meets exactly i distinct menus; B_0=1, B_1=0 because menus are forests. A binary coloring is uniform modulo global complement. Let A_j be the event that no edge of menu j crosses its cut. For J a set of r menus let d_J be the cycle-rank of their union. The joint failure probability is exactly 2^{-3r+d_J}; this is just rank of their combined edge-equality equations. Also 2^{d_J} is the number of binary cycle vectors supported entirely in the union of the J menus. With B_i counted by support, the r-fold sum of intersection probabilities is therefore
 S_r=2^{-3r} Σ_{i=0}^r binom(12−i,r−i) B_i.

Odd-order Bonferroni gives Pr(no bad menu)≥Σ_{r=0}^t (−1)^r S_r for t odd. Interchanging sums yields exact finite linear forms in the B_i. The following are NECESSARY for any obstruction:
  t=3: 2 B_2+B_3 ≥ 52;
  t=5: B_5+28 B_3 ≥ 6496+112 B_2;
  t=7: B_7+29 B_5+1246 B_3 ≥422344+8596 B_2+168 B_4+2 B_6;
  t=9: B_9+34 B_7+1611 B_5+78820 B_3 ≥27033756+551704 B_2+11256 B_4+228 B_6+4 B_8.
Every coefficient arises by multiplying the truncated Bonferroni inequality by 2^{3t}. The t=5 zero coefficient on B_4 is exact; counting ordinary four-menu obstructions cannot alone rescue this test. The t=3 inequality in particular excludes any carrier in which every triple of menus is acyclic (indeed any carrier with B_2+B_3≤25), and similarly more detailed short-support constraints can defeat otherwise dense 12-site diagrams. The inequalities are valid for any 12 disjoint three-edge forest menus regardless of graph order, but only a sufficient selector statement if a strict reverse inequality holds.

For rank25 the whole cycle register is size 2^25, and exact successful cuts (mod global complement) equal
  2^(-25) Σ_{i=0}^{12} (−1)^i 7^{12−i} B_i.
This follows by full inclusion-exclusion: every cycle vector of support i contributes (−1/8)^i (7/8)^(12−i). The numerator is a nonnegative multiple of 2^25; zero is the remaining target. The current odd-cut forms give separate certifiable necessary projections even when enumerating the whole space is inconvenient.

Exact integer coefficient table (i=0,...,t):
t=3: (52,−31,−2,−1)
t=5: (6496,−994,112,−28,0,−1)
t=7: (422344,−60382,8596,−1246,168,−29,2,−1)
t=9: (27033756,−3861973,551704,−78820,11256,−1611,228,−34,4,−1).
Replay by for each i sum (−1)^r 2^{3(t−r)} binom(12−i,r−i) from r=i to t. B_1=0. A vector may be a disconnected union of cycles; counting only simple cycles is NOT justified in this budget. This keeps the colored support without relying on motif independence. No exclusion of all 12-site carriers by these inequalities alone is claimed.
