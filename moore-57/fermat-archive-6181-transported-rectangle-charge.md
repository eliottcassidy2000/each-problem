# S6181 — A transported rectangle charge for a Moore tournament encoding

Source: [gap and Moore balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_gap_and_moore_balance_20261127/README.md). This is a conditional encoding theorem, not a Moore-57 existence theorem.

Let m=d−1, P=P_ij, s=S_ij, w=(S²)_ij and K=G_ij P^T. Align the j-shore to the i-shore using the direct matching. Set Q=Σ_{k≠i,j} S_ik S_kj P_ik P_kj P^T. By the Moore equation, Q has zero diagonal, every off-diagonal entry ±1, and all row and column sums w. Its individual summands are disjoint. Write A_i,A_j for arbitrary internal skew tournament matrices, B=P A_j P^T, r=A_i 1, t=B1. Direct multiplication gives

K=(m−4)w J+4Q+s(r1^T−1t^T−2A_i−2B).

Thus on every distinct a,b the literal rectangle
D_ab=K_ab+K_ba−K_aa−K_bb=4(Q_ab+Q_ba)
is −8,0,+8. Neither internal tournament appears. This is stronger than the old constant-mode mean: it recovers the entire agreement graph of the signed two-step transport, including its signs. In particular the signed degree (positive minus negative edges) of each vertex is w, and there are at least m|w|/2 nonzero unordered rectangles. Equality holds iff the nonzero rectangles all have the sign of w. The zero rectangles form a graph of even degree, since the incident signed degree w is odd when d is odd and m is even.

With C=I−J/m, the centered symmetric component is exactly
sym(CKC)=4(sym Q−(w/m)J).
The squared Frobenius norm is 16(2E_agree−w²), where E_agree counts nonzero unordered rectangles. Consequently ||CKC||_F²≥16(m|w|−w²). These are deterministic centered block bounds, not statistical lower bounds. The antisymmetric residual is 4 skew Q−2s C(A_i+B)C; the two budgets are orthogonal. The diagonal of sym Q is zero, so it can also be recovered from sym K by subtracting (K_aa+K_bb)/2 and dividing by 4. No quotient relabeling beyond the known direct matching is needed.

Degree 57 has some |w|≥3 as in the source (a quotient with all |w|=1 would switch to a doubly regular tournament, impossible at 57≡1 mod4). Thus that aligned block necessarily has at least 84 nonzero rectangle charges; all 56 rows have signed degree w. For the optimal maximum-mean Paley-59 deletion |w|=3, the isolated symmetric squared-energy floor is 16(168−9)=2544, regardless of the internal boards. For any larger |w| the support floor grows; the energy formula should be evaluated at that actual w, not assumed monotonic up to 55.

Three archive roots: [four-cuff module reconstruction](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_diamond_module_reconstruction_20261127), [literal parity cube](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_literal_parity_cube_20261126), [named boundary prism](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime24_boundary_and_hexagon_prism_20261126). Littlewood's [bare forest gluing debt](https://github.com/eliottcassidy2000/each-problem/commit/93433c27f1e3eefda62c121c680a0bad558b4068) likewise separates named gluing from unmarked path counts: here the surviving symmetric charges cannot be inferred from the quotient mean alone.
