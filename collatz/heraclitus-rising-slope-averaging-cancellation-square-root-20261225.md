# Thin strip cancellation: average specialization slopes, degree O(B^(3/2)/log B)

Follow [the thin resultant](https://github.com/eliottcassidy2000/each-problem/commit/c6e0f9e201ec61b3b9cdd9e1611bd98362adf457) and [Lagrange's repeated-root certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798205112885579). The latter lowers specialization degree to O(B²/(log B)²) but leaves cancellation with G at a small-width factor. The missing step is to choose the integer specialization slope separately for each irreducible factor, *averaging the actual bivariate intersections*. Below all source hypotheses remain in force; no Collatz convergence claim.

## Intersection count, including singular fibers
Let P,Q coprime Laurent polynomials, normalized to min X exponent zero, X degrees d,e, transverse widths w_P,w_Q. For t≠0, every distinct nonzero common X root of P(X,t),Q(X,t) contributes one to the corank of their Sylvester matrix: its evaluation functional on the space of polynomials of degree <d+e vanishes on both row families. The functionals at distinct roots are independent by Vandermonde. Thus the determinant has vanishing order at least the number of such common roots (over the local ring, constant row/column operations isolate the rank and each remaining row is divisible by Y−t). Summing over t shows
  # {(x,y)∈(C*)² : P=Q=0} ≤ R := e w_P + d w_Q
by the thin resultant width lemma. For P an irreducible rational Laurent factor of F with positive X-width, no Y fiber can be identically zero, since a common root of all its coefficients would give a Y-only irreducible factor. Hence at most d intersections lie above each y.

## Average cancellation with Q=G
For a fixed intersection (x,y), it occurs in the specialization X=t^n,Y=t precisely when x=y^n. If y is not a root of unity, this holds for at most one integer n. If y has order r, at most 1+N/r values of n in [N,2N−1] work. Write X_N for the sum over these N slopes of the number of distinct common specialized nonzero roots. Therefore
  X_N ≤ R + N Σ_(torsion intersections) 1/ord(y).
At most d φ(r) intersections have y of order exactly r. Split at T≥1: the low-order sum is at most d Σ_(r≤T)φ(r)/r≤dT, the high-order sum at most R/T. Choosing T=max(1,sqrt(R/d)) gives
  X_N/N ≤ R/N + O(sqrt(Rd)+d).
So some n in [N,2N−1] loses at most this many distinct roots. No bound on cyclotomic orders or independence assumption is used here. The distinction between a distinct y and a physical intersection (x,y) is crucial.

## Apply the new budget to each factor
Let b=ln B, δ≪1/b. Source P has positive X-width d>1000b, w_P≤40δ, deg_X G≤6B, w_G≤92δ. Thus R=O(B/b). For each n in our interval, the Euler derivative D=nX∂_X+Y∂_Y and Res_X(P,DP) are nonzero as Lagrange observed: irreducibility, degree and single Y monomial per occupied X column imply a putative quotient depends only on Y, but the coefficients multiply by differing specialized degrees. The Sylvester Bezout identity gives at least m−1 order of the resultant at a root of multiplicity m of P(t^n,t); therefore repeated-root excess ≤2d w_P. The specialized exponent span is ≥(n−λ)d−w_P. There are consequently Ω(nd) distinct nonzero roots before cancellation. For the chosen good slope after cancellation the count is at least
  (N−λ)d−w_P−2d w_P−R/N−O(sqrt(Rd)+d).
Take N=ceil(A sqrt(B)/b), large fixed A. Since d>1000b, R/(N²d)=O(A^−2), sqrt(Rd)/(Nd)=O(A^−1) and d/(Nd)=o(1). Thus Ω(Nd) distinct poles survive for the chosen n of each factor. The source specialized cyclotomicity argument holds uniformly for all n∈[N,2N−1], with log degree still O(b), log Taylor prefix O(b), and same b/R_strip Mahler upper bound (R_strip is the source strip scale factor, not the intersection count R here).

Now reuse the prime band [20b,40b] and all-usable-prime incidence bound. If no power-resultant vanishes identically, there can be only O(d) surviving poles: its width is at most 2p d w_P=O(d), and a fixed positive fraction of primes is usable for every pole by the order bound. But N→∞, contradiction. Thus for each irreducible factor choose its own good n, deduce some power-resultant vanishes, and the source's Laurent binomial-factor theorem follows. The total specialized degree is O(n B)=O(B^(3/2)/log B). We do not need one slope to work simultaneously for every factor.

A sharper data-dependent choice is N with Nd≫R/N+sqrt(Rd)+d. This is the natural square-root trade between transverse resultant width and factor X-width. A genuinely constant n is still not proved. The rising-strip scale and all-orbit convergence remain unchanged; this only compresses its substitution/cancellation proof step.
