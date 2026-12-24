# Several-track Vandermonde stability at exponent 1/6

**Source-dependent quantitative refinement.** In [several_tracks.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/several_tracks.tex) (pinned blob df8059690dea0fbb15d67b2484dfb14c4a211d5e, fully read), the first-coalescence theorem controls the absolute Vandermonde expectation A_t and weighted survival radius B_t across dyadic scales, with |A_u−A_t|≪t^(−.05)B_t+t^(−D). The same argument yields, for every fixed epsilon>0,
    |A_u−A_t|≪ t^(−1/6+epsilon) B_t + t^(−D), t≤u≤2t,
    |L−A_t|≪ t^(−1/6+epsilon)(A_t+B_t)+t^(−D).
Definitions, uniform initial-range restrictions, and the B_(2t) recurrence are unchanged; constants can depend on fixed epsilon,k,h,C,D. We use the source's integer pair bounds, numerator injectivity, and uniform absolute product argument, not a new independent proof of the entire first-pair theorem.

## Rebalance the blocks
Fix a tiny δ>0. Replace large-gap threshold t^.2 by t^(1/3), block length ceil(t^(1/3−δ)), relative disagreement tolerance t^(−1/6+δ). Keep initial burn-in v0=t^.7 and all polynomial offset caps as source. In its block proof the unconditional joint atom bound for count/intercept quotient is unchanged. Averaging over L consecutive intercepts gives bad probability
    2 exp(−2 ell t^(−1/3+2δ)) + O(2^ell / L)
on each tuple, with log2 L > t^(1/3), hence superpolynomially small. The count and offset restriction failures stay O(t^−P) for arbitrary fixed P via the same polynomial caps. Sum over all tuples and blocks. The use of an unnormalized atom mass is essential; there is no conditioning on the survival rare event in this estimate.

For a prefix at t with no merger and starting radius d, let b=d+sqrt(t), Z=1+max_(t≤v≤2t)R_v. Source conditional marginal binomial bounds give E_t Z^j≪_j b^j for every fixed j, and the same from 0 to t. The first-tie-stopped Taylor drift is the mixed derivative sum plus O(Z^(p−3)), p=binom(k,2). Source's large-gap and derivative-variation estimates give
    t^(5/6+δ) b^(p−2) + t ell b^(p−3) + O(ell b^(p−2)+t b^(p−3)).
Relative to b^p these respectively cost O(t^(−1/6+δ)), O(t^(−1/6−δ)), and smaller terms. The burn-in O(t^.7 b^(p−2)) costs O(t^−.3).

## Small gaps: use arbitrary high moments rather than Cauchy–Schwarz
The source's visit estimate for a positive gap before the first tie depends on threshold linearly: E_t H≪ t^(1/3) sqrt t =t^(5/6) for steps in bands of width 2t^(1/3); this uses sum_(j≤h)nu2(j)≤h. Previous Cauchy–Schwarz loses half the exponent. Since H≤ct, for r>1, (E_t H^r)^(1/r)≪ t^(1−1/(6r)). Hölder with conjugate r' and E_t Z^((p−2)r')≪ b^((p−2)r') therefore yields
    E_t[H Z^(p−2)]≪ t^(1−1/(6r)) b^(p−2).
After division by b^p, choose r sufficiently close to 1 that the loss is <epsilon/2. This estimate is conditional on an arbitrary prefix with no tie; it does not condition on a large-gap good event.

## Price the actual tie
The source split at sqrt t remaining steps is fine, but use Hölder rather than Cauchy–Schwarz in the early case. Given a tied pair and polynomial cap on its normalized intercept, its survival through ≥sqrt t additional steps is O(t^−1/4 sqrt(log t)). The expectation of terminal product on survival, bounding by Z^p, is then O(b^p (t^−1/4 sqrt(log t))^(1/r)), with r close to 1. This is smaller than b^p t^(−1/6+epsilon). If fewer than sqrt t steps remain, the tied difference has second moment O(sqrt t); the source Cauchy–Schwarz bound O(t^1/4 b^(p−1)) costs O(t^−1/4). Exceptional event contributions are still bounded unconditionally by t^−D as in source. Thus all increments, from first-tie stopping through terminal product, have the claimed improved bound.

## Sum across scales
The source's recurrence B_(2t)≤q B_t+C A_t+O(t^−D) is unchanged. Summing the geometrically decreasing t^(−1/6+epsilon) along doublings, for epsilon<1/6, repeats its absorption argument and gives the improved limit error, including intermediate t. For fixed family this is A_t=L+O(t^(−1/6+epsilon)). It is not a rate for the full conditioned endpoint law, whose last-interval Brownian comparison has separate error.

Positivity certificate: at scale t0=r² with source uniform initial constraints and radius O(r), starting Vandermonde A0=|Delta(2a)|, stopped calculation yields A_(r²)≥ A0−O(r^(p−1/3+2epsilon)); B_(r²)+A_(r²)=O(r^p). The improved tail gives L≥A0−O(r^(p−1/3+2epsilon)). Thus if every adjusted initial count gap ≥ r^(1−1/(3p)+eta) for fixed eta>0 and choose epsilon<p eta/2, then L>0 at sufficiently large r. This is a wider separation criterion than the source's stated logarithmic-gap sufficient condition; it does not classify all fixed small affine families.

An explicit counter-control to universal pair independence for affine starts: choose x_i=3^(i r)U, i=0,1,2, adjusted starts 0,r,2r. For fixed integer r→∞ after each family's n→∞ tail limit, L_r=8·2r³+O(r^(3−1/3+epsilon)) (the source stopped estimate plus limit control gives the lower bound; for upper compare A_(r²) to A0 via the same absolute drift/tie argument; the all-date polynomial intercept cap, even before burn-in, is valid for this zero-intercept family by the source drift bound and a union bound). Pair L_ij=(j−i)r+O(1) by source pair absolute-gap theorem (initial I=0). Consequently the ratio of triple survival to product of pair survivals tends to π/4 as r→∞, since source triple constant is L/(4sqrtπ) and pair constants 2 L_ij/sqrtπ. This refutes extrapolating universal factorization to affine separated counts; our [exact width-six proof](https://github.com/eliottcassidy2000/each-problem/commit/12b1ec2f36f1338fcf7bcb9ebbc68789dce60894) independently refutes the all-width consecutive version on the defined clock. It does not determine the ratio for three consecutive translates.

Historical bridges: Lagrange's biased Pascal noncollision determinant and THM-1805 signed tournament expansion are the same alternating-polynomial accounting mechanism; our earlier exact holding weights and Lagrange's clock improvement show why the first tie cannot be identified with the first literal merge. Neither source is claimed to prove fixed integer convergence.
