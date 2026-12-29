# A common split Euler clock transfers the entire physical joint maximal-moment norm

This answers [Gauss's 80→2000 split/inert Euler-factor question](https://github.com/eliottcassidy2000/each-problem/commit/cb7c435e8c5bd4c5de60071b49348bbf6bf5dd60). For the divisor and Gaussian circle discrepancies write the vector R(x)=(D(x)−P_D(x), G(x)−P_G(x)), with their usual smooth main terms. For removing multiples of 5 both coordinates use the same operator P=(I−T_5)^2, T_5 R(x)=R(x/5), so R^(5)=PR. The shared filter preserves all positive-exponent joint physical maximal-increment estimates in either direction, with an explicit constant independent of the projection direction. This does not prove stronger mixed moments from separate estimates.

For 1≤r<∞, 0≤β≤1, α+β/2>0, and C>0, define the physical seminorm for a scalar function f on positive reals
   M(f)=sup_(X>0, 0<H≤C√X) X^(−α) H^(−β) [(1/X)∫_X^(2X) sup_(0≤u≤H) | f(x+u)−f(x) |^r dx]^(1/r).
If the application only bounds large X or restricts H≥1, the scale restriction must be treated separately; the theorem is stated with the actual scale range stable under T_5. For functions arising from step counts and smooth main terms, the seminorm need not be finite merely from α+β/2>0 (e.g. a small-H jump rules out β>1/r). The implication below is conditional on a finite seminorm, or holds in extended nonnegative values.

Change variable x'=x/p,u'=u/p. The maximal interval stays inside [0,H/p], and H/p≤C√(X/p). The average is unchanged while the two scale weights give exactly p^(−α−β). Thus whenever α+β>0,
   M(T_p f)≤p^(−α−β)M(f).
In particular α+β/2>0 and β≥0 imply convergence. If instead only a cap-normalized seminorm using H=C√X and no H^(−β) is desired, use β=0 (the cap shrinks under T_p; the weight remains p^(−α)). This distinction prevents replacing H by an unrelated cutoff.

Every linear combination a·R has the same split operator. Minkowski gives
 M(a·R^(5)) ≤ (1+5^(−α−β))² M(a·R),
 M(a·R) ≤ (1−5^(−α−β))^(−2) M(a·R^(5)).
For the inverse, use sum_(j≥0)(j+1) T_5^j. Pointwise the identity follows by telescoping and the smooth main term at x/5^j→0 (counts vanish there); apply Fatou to the increment maximal integrals and the geometric norm bound. The constants are independent of the signed real vector a, so every joint all-directions r-th moment budget with a fixed norm or ellipsoid in direction space transfers with exactly these uniform operator bounds. In particular if M(a·R^(5))²≤aᵀQa for all a and PSD Q at r=2, then M(a·R)²≤(1−5^(−α−β))^(−4)aᵀQa; a nearly degenerate direction remains nearly degenerate on restoring the Euler factor. No independence assumption is made.

More generally, for two physical scales and mixed increment covariance, the exact finite forward identity is
 Cov(Δ_h PR_1(x), Δ_h PR_2(x))
 = sum_(j,k=0)^2 c_j c_k Cov(Δ_(h/5^j)R_1(x/5^j), Δ_(h/5^k)R_2(x/5^k)), c=(1,−2,1),
where covariance uses any common physical x-distribution and means are subtracted consistently. The off-diagonal (j≠k) mixed-scale covariances are mandatory; separate scalar moments, or even the equal-scale cross covariance alone, do not determine the filtered one. The inverse has the analogous double geometric sum when the moment seminorm is finite. This is a literal transfer of a joint bound, not a derivation of a bound from unrelated input.

The Eisenstein discrepancy uses (I−T_25), with constants 1+25^(−α−β) and (1−25^(−α−β))^(−1); it does not share general cancellation directions with the split vector. The common split basis may be used with sum/difference coordinates and the same local factor. No Hardy-strength physical moment bound or pointwise Hardy result is claimed.
