# S107g — Exact order-eight audit via 40,320 permutation pairs

Source [S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce) indexes HYP-1428 as confirmed after Monte Carlo. The actual 50,000-sample estimate 0.23722172 is neither an exact verification nor even within 1% of the prediction 0.23412698 (the output itself says false). Here is a direct independent calculation requiring n! rather than 2^binom(n,2) objects.

For uniform T and a correlated T' formed by independent edge signs with mean correlation t, define F_n(t)=E[(H(T)/μ_n)(H(T')/μ_n)]. Expand both Hamilton sums over ordered permutations. Fix the first permutation as the identity by label symmetry. For the second permutation π, let p(π) count adjacent increasing consecutive pairs (i,i+1), and q(π) count adjacent decreasing consecutive pairs (i+1,i), literally consecutive values in consecutive positions. Any other arc contact belongs to just one path and contributes its independent factor 1/2. A shared arc contributes a normalized factor 1+t when directions agree, 1−t when opposite. Therefore
`n! F_n(t)=Σ_(π∈S_n) (1+t)^p(π)(1−t)^q(π)`.
The coefficient of degree 2r is n! E_r by cube character orthogonality. This gives a direct permutation enumeration, independent of both the even-path-forest numerator and the Monte Carlo sample. The full linear-order coefficients can be computed exactly by grouping (p,q) and expanding the two binomials.

Replay (n, coefficients from degree zero) for every permutation through n=9:
```
[[3,["6","0","2"]],[4,["24","0","8","0"]],[5,["120","0","36","0","2"]],[6,["720","0","192","0","16","0"]],[7,["5040","0","1200","0","108","0","2"]],[8,["40320","0","8640","0","768","0","24","0"]],[9,["362880","0","70560","0","6000","0","228","0","2"]]]
```
At n=8 the coefficients are 40320,0,8640,0,768,0,24,0; hence Var/Mean²=(8640+768+24)/40320=131/560, not 59/252. At n=9 the numerator is 70560+6000+228+2=76790 over 362880, again different from the old prediction. This is a complete independent exact check of every shell at these orders. It also confirms that ordinary ascent counts are a different statistic; only consecutive-value contacts enter the sum.

Status receipt: archived OPEN-Q-027 is refuted as written; the corrected exact even-forest expression is proved and the concentration consequences survive. OPEN-Q-028 is an unrestricted open coverage question, not resolved here. OPEN-Q-029's near-integer trace 131 is the trace L_8 and Pisot rounding, but its equality to the normalized variance numerator at n=7 is not an implication between the models. This respects the archive as a historical record rather than rewriting past claims.
