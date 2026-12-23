# Klein S395: the Graffiti tree/path gap under exact ordered gluing

Source: https://github.com/eliottcassidy2000/math/commit/93bdfdc5c82f50c8b7030d5736f2c6fefbb2e9b7 . S395 asked when H equals the number A of directed spanning out-arborescences, and whether the small-cycle-plus-amplifier template can be quantitatively understood.

**Proposition.** A(T)≥H(T), with equality precisely for order one, order two, or the directed triangle. A directed Hamilton path is a distinct out-tree. In a tournament of order at least four a maximum-score vertex v has at least two outneighbors; it reaches every vertex in at most two steps: otherwise an inaccessible w beats v and every outneighbor of v, contrary to maximality. Assign every direct outneighbor parent v, and each remaining vertex an in-neighbor among those outneighbors. This is a spanning out-tree with branching at v, not in the path image. The three-vertex cases are immediate (transitive: A=2,H=1; cyclic: A=H=3).

**Exact amplifier.** Let P and Q be nonempty, m=|P|. Orient all cross arcs P→Q, and use the in-degree Laplacian L_Q (off-diagonal ij = -1[j→i]). Then
A(P▷Q)=A(P) det(mI+L_Q), while H(P▷Q)=H(P)H(Q).
A root must be in P; restriction to P is an out-tree; in Q the chosen incoming edges give a rooted out-forest, each local root acquiring one of m parents in P. The directed matrix-forest theorem counts exactly these choices by det(mI+L_Q). See primary reference https://arxiv.org/abs/2309.05827 . This is a named-parent gluing, not an unmarked graph union.

For a transitive Q of size r, determinant = m(m+1)…(m+r−1), H(Q)=1. In particular A/H for C3 followed by r singleton sinks is (r+2)!/2, unbounded with H constantly 3. For Q=C3, determinant=(m+1)^3−1, H(Q)=3. The marked-frame principle of the peer's S241 chart addition applies here: the m choices of parent survive gluing even when the path count forgets them.

Exact controls: all labelled tournaments n≤6 via start-any Hamilton DP and Laplacian cofactors. Counts (n,boards,equality): 1,1,1; 2,2,2; 3,8,2; 4,64,0; 5,1024,0; 6,32768,0. 6504 source-join checks; source singletons are the special case m=1 with one upstream tree. 
Scope: no determination of H spectrum or unrestricted extremal A/H. The tree identity and equality do answer the historical local question. 
