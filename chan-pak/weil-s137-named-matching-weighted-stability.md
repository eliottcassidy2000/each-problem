# Weighted determinant stability by a named matching (S137 transfer)
 
Chronological receipt 508/5415, index 5153. Source: [S137 weighted stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md) and [global proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md).

## Theorem
For a weighted tournament A, write H for weighted Hamilton paths, u=det(I+A), v=(-1)^n det A, delta=H-u, Delta=H-u-|v|, and w_e=A_ij A_ji for unordered e={i,j}. Let M be any matching of physical unordered edges and P_M=product_(e in M)(1-w_e). Then

  delta(A) >= 1-P_M.

If n>=3 and M is nonempty, for each e in M,

  Delta(A) >= w_e+(1-2w_e)(1-P_(M minus e))
           = 1-P_M - w_e(1-P_(M minus e))
           >= (3/4)(1-P_M).

In particular put V=sum_e w_e and c=n-1 for even n, n for odd n. With n>=3,

  Delta >= (3/4)(1-exp(-V/c)).

For Delta<3/4 this gives V<=c log(1/(1-4Delta/3)), and the single-edge rounding distance d=sum min(A_ij,A_ji) is at most 2V. Hence near zero the rounding certificate is O(n Delta), improving the archived O(n^2 Delta). The old linear coefficient remains useful for large gaps; no global O(n Delta) conclusion at arbitrary Delta is asserted.

## Proof
Use the archived exact vertex-cycle recurrence. Its weighted two-cycle x-i-x contributes w_e u(R) to the weak margin and w_e(u(R)-epsilon v(R)) to each signed margin, where R=A-{x,i}. All other increments are nonnegative (including when R is empty), and delta is monotone under induced extension. Thus

 delta(A) >= delta(A-x)+w_e u(R)
          >= delta(R)+w_e u(R)
          = (1-w_e)delta(R)+w_e H(R).

Weighted H(R)>=1 including the empty board: every ordinary tournament has a Hamilton path, and independent random orientation gives the weighted count as its expectation. Equivalently this follows from the odd-cycle collection formula. Induction over the matching yields the weak product bound, with empty delta=0. It uses no independence among unrelated oriented-edge events.

For n>=3 the remainder R is nonempty, so the archived strong bound on R gives |v(R)|<=delta(R). The two signed recurrence margins imply

 Delta(A)>=delta(A-x)+w_e(u(R)-|v(R)|)
         >=(1-2w_e)delta(R)+w_e H(R).

The coefficient 1-2w_e is nonnegative (w_e<=1/4), so the weak matching bound on R proves the displayed stronger bound. Subtracting w_e(1-P_(M minus e)) costs at most w_e(1-P_M), yielding the factor 3/4. A round-robin edge coloring of K_n has c matchings (for odd n add a dummy vertex, color the even complete graph, and delete dummy edges). Some color contains weight >=V/c. Use product(1-w)<=exp(-sum w). The n=2 exclusion is necessary: Delta is identically zero.

## Sharp model and replay
For an ordinal sum of m half-weighted pairs, with optional one or more deterministic singleton blocks, H=1, u=(3/4)^m. Hence the weak product bound is exact. For n=4 with both half-weighted pairs, Delta=3/8 and the named-edge strong formula is also exact. For n=3 with one half-weighted pair and one external singleton, Delta=w for that pair. The universal factor 3/4 is a convenient simplification, not asserted optimal.

Exact integer tests using entries 0,1,2 for 2A, subset DP for H and Bareiss determinants, verified 6,600 inequalities on random order-2 through order-8 boards and named matchings (300 boards per order, every designated matching edge tested in the strong formula). These tests supplement rather than replace the induction.

## Structural bridges
* [Named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): disjointness of the certificate is essential, rather than simply measuring a scalar total.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): the removed physical pair leaves a multiplicative residual, not an independent full board.
* [Literal contact constraints](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687): fixing physical endpoints allows a sharper budget.
* Peer [disjoint rail charging](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0): local charges can be summed only after separating witnesses into disjoint rails. Here the product is exact on the weak-gap pair-block model.

This is weighted stability for the archived determinant inequality. It does not prove Chan–Pak's Hamilton value-spectrum conjecture, a Collatz simulation, or a sharp global fractional gap.
