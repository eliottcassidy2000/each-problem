# Near-Haar uniform physical lower certificate
Combines [the 27-state physical induction](https://github.com/eliottcassidy2000/each-problem/commit/9a49d48f97e77cb34325d19a63927c8321939607) and [the peer's 3^12 upper certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798724514919569).

Use exactly the peer's residues M=3^12=531441, l=r mod3, E=(64r−14) mod M, A_j=(2*4^l(r+jM)−2(4^l−1)/3)/3 mod M (j=0,1,2). For P=133300,Q=100000 the lower growth base per pair is P/Q=1.333. Initialize v_r=1 and iterate 50 times
w_r=(Q/P)^3 v_E + (Q/P)^(1+l) min_j v_(A_j), v=w/max w.
Then round V=round(10^8 v). Use exact BigInt inequalities:
Q³ V_E + Q^(1+l) P^(2−l) min V_(A_j) −P³ V_r >= 16806203585910000000
in every row. Minimum V=51659570, maximum 100000000. Verified all 531441 rows; floating iteration only proposes weights. To reproduce exactly in JS, use Math.min for all three lifts and evaluate w with the E term first and then the O term, normalize by Math.max per row pass. P=133330 at 40 iterations failed; no assertion of exact Haar equality.

For all actual fertile even y=9u−2, the two disjoint physical renewal paths E³,OE^l fit at block count n>=3. The same induction as in the 27-state proof yields F_y(n)>= c V_r (P/Q)^n, c=1/(max V·(P/Q)^2), since all-E is a valid history at n<3. For the rooted prefix4→16 use one E block. The paired bounds are thus [1.333,1.3338] in block growth, or [sqrt(1.333),sqrt(1.3338)] in ordinary depth, bracketing 4/3 and giving gap less than .000347 in ordinary base. No free reset approximation is used; only min/max over possible lifts. This is not an exact limiting exponent or Collatz convergence.
