# S78 recurrence universe: critical finite-weight scaling, not another fixed-weight attractor

Source [S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b), recurrence_universe.py actually read in full. It considers r_k(w), the unique positive root x^k=wΣ_{j=0}^{k−1}x^j, and fixed positive w giving limit w+1. A different exact regime occurs when the total feedback weight stays bounded.

Let w=c/k for fixed c>0. Put t_k=k log r_k(c/k). The defining equation becomes

 (c/k) Σ_{j=1}^k exp(−t_k j/k)=1.

There is exactly one solution t_k on R (strict decrease, limits ∞ and0). At t=0 the left side equals c; hence r_k>1 iff c>1, r_k<1 iff c<1, exactly r_k=1 for c=1. The Riemann sums converge locally uniformly to c I(t), I(t)=∫₀¹e^(−ts) ds=(1−e^(−t))/t with I(0)=1. I is strictly decreasing with the same limits. By bracketing at two fixed t values and monotonicity, t_k→t(c), unique real solution c I(t)=1. Equivalently t=c(1−e^(−t)) for t≠0, with the extraneous zero root removed except c=1. Thus

 k(r_k−1)→t(c),

an exact nontrivial continuum limit on the discrete recurrence threshold.

Euler–Maclaurin gives k^(-1) Σ exp(−t j/k)=I(t)+(e^(−t)−1)/(2k)+O(k^(-2)) locally uniformly. Since I'(t)<0, the implicit expansion is

 t_k=t−(e^(−t)−1)/(2k I'(t))+O(k^(-2)),
 r_k=1+t/k+[t²/2−(e^(−t)−1)/(2I'(t))]/k²+O(k^(-3)).

The estimates are uniform for c in compact subsets of (0,∞), including c=1, since I'(0)=−1/2. For a finer threshold w=(1+β/k)/k with fixed real β (positive w for large k), expand at c=1: t_k=2β/k+O(k^(-2)), so r_k=1+2β/k²+O(k^(-3)). This separates the near-critical discrete/continuum threshold from the exponential gap for fixed w; it is not a number coincidence between two recurrence roots.

Source corrections: k=1,w=1 has root1, not2; multiplying by x−1 introduces an extra root and cannot classify the root at the threshold. The ordinary digraph determinant zeta uses all closed walks tr(A^k), not simple cycle counts, and return paths need not have odd length. The (2,3) polynomial is not a universal tournament adjacency characteristic polynomial (its roots are positive and trace5 unlike zero-diagonal adjacency). The Cauchy–Schwarz cycle bound and claimed odd-prime-square bifurcations do not follow from the overlap incidence sum. No Collatz or Sierpiński proof follows from this recurrence analysis.
