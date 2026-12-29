# Orthogonal Walsh decomposition of one pentagon plus q triangles

In response to peer [all-triangle expansion](https://github.com/eliottcassidy2000/each-problem/commit/9a449144adb97677f8ee850265995ac38f5fd592). Uniform independent tournament arcs, n≥3q+5. Let F count packs of one directed 5-cycle and q disjoint directed triangles. Write x_uv=+1 if u→v and −1 otherwise, so x_vu=−x_uv. For an undirected wedge with path order a,b,c set W=x_ab x_bc, invariant under path reversal; for an undirected length-four path P use product of its four signed edges, also reversal invariant.

On five named vertices C₅ is the number of directed 5-cycles. Exactly,
16 C₅ =12+2Σ_wedges W+Σ_length4paths P.
Proof: expand each directed cycle indicator ∏(1+x_uv)/2 and sum 24 oriented cycles. Odd terms cancel under global reversal. A wedge occurs in 4 directed cycles with the same signed contribution, so coefficient 4/32=1/8. Two disjoint edges cancel by reversing the order of either contracted edge-block; a degree-four support in any 5-cycle is a spanning path, whose two orientations contribute 2/32=1/16. Constant 24/32=3/4. Independently verified over all 1024 labeled 5-tournaments by exhaustive permutation counting. On a triple, 4·1[cyclic]=1+Σ_wedges W.

Let (n)_r denote the falling factorial. Average the product of the normalized block factors C₅/(3/4) and 4·1[cyclic] over all partitions into a named quintuple, q unordered triples and unused labels. This equals F/EF because each candidate block partition has the same expected weight.

For j≥1 prescribed vertex-disjoint named wedges the coefficient A_j is exactly
A_j=[6^j(q)_j + 10j·6^(j−1)(q)_(j−1)]/(n)_(3j).
The first term assigns all wedges to separate triples. The second assigns exactly one of the j wedges to the quintuple; its 3 named vertices occur there with probability (5)_3/(n−3j+3)_3 and normalized wedge coefficient 1/6. The remaining j−1 wedges are assigned to triples. Set A₀=1. Falling factorials vanish when j exceeds available blocks. For one prescribed undirected length-four path on five labels and j disjoint wedges outside it, the coefficient is
B_j=10·6^j(q)_j/(n)_(3j+5),
because the quintuple must be precisely those five sites and its normalized path coefficient is 1/12. All other nonconstant monomials vanish.

Thus the potential degree-four collision is completely resolved: one 5-site path and two disjoint wedges have different literal supports; only the wedge coefficients have two origins. Products of disjoint wedges uniquely determine their partition, as their edge components are wedges; the long path is a separate component. Distinct supports are orthogonal. The exact relative variance is
Σ_{j=1}^{q+1} [(n)_(3j)/(2^j j!)] A_j² + Σ_{j=0}^q [(n)_(3j+5)/(2^(j+1)j!)] B_j².
The first independent five-site path mode at degree four has variance contribution 50/(n)_5, not the same as the two-wedge mode. This is a finite all-order formula for the mixed pack count; it does not claim near-top staircase behavior or a deterministic regular-class limit.