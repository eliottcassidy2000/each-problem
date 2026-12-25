# Plasma progression mixing: two-centered-factor gain in the arcsine energy tariff

2026-12-25. Independently read pinned [uniformity.tex L601–800](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex#L601-L800): martingale-energy bound from arcsine variance profile, unique lift to integer/real cubes, arithmetic progression averaged over difference, and beginning weighted real translates and their Jacobians. Rechecked L1–150 (dyadic cell estimate). This extends the quantitative interpretation of the progression corollary, following our previous [height-free block/circuit result](https://github.com/eliottcassidy2000/each-problem/commit/4e176ed19216ad5dbb1b87b4dbd47b5f96a11286). All uses of centered-mark cube uniformity are under the source's stated inputs.

## Two centered factors, not one

For fixed k>=3 and bounded marks f_0,...,f_(k-1), let B=max_i B_n(f_i-d(f_i)) in the notation of the source, where 2^n is its dyadic ambient size for N and order k. The source proves B=o(1); its bound is O(E_0^2+log(2n)/n+epsilon_n), without a rate for epsilon_n. We prove

    sum_(1<=h<=N/(k-1)) |sum_(1<=x<=N-(k-1)h)
       [prod_i f_i(x+ih)-prod_i d(f_i)]|
      <= C_k N^2 B^(1/2^(k-1)).

The direct one-center argument of the source gives B^(1/2^k). The improvement does not assume any quantitative arcsine convergence.

Expand about the means, and keep the sign weight on h from the source. Terms with exactly one centered factor are easy: for fixed h this is a translated interval sum. The source cell estimate cube_cells, with the zero frequency included in its first band, implies

    |sum_(x in J) (f_i(x)-d(f_i))| <= C N B^(1/4)

uniformly for every subinterval J of [1,N]. Hence all single-center terms cost O_k(N^2 B^1/4).

For a term with two or more centered marks, use the same cyclic ring R=Z/qZ as the source, q=1+k! ceil(4(k+1)N/k!). The forms are L_i=x+ih and L_weight=h. Choose any two centered ones L_p,L_q. Their joint evaluation is exactly uniform on R^2 since q is coprime to every prime dividing p-q (q equals 1 mod k!). For every other form L_i, translate along (-i,1) to preserve it; both distinguished increments are units p-i,q-i. For the weight on h, translate along (1,0), both distinguished increments are one. These are all k-1 remaining factors. Repeated Cauchy–Schwarz, one for each, gives a product of two (k-1)-cubes with shared Haar increments, just as in the previously derived binary matroid estimate. Given those increments the two distinguished bases are independent exactly, by the unit determinant. Applying Cauchy–Schwarz to their conditional means and adding one independent Haar base difference gives

    |E_{x,h} weight(h) prod_i F_i(L_i)| <=
        ||F_p||_{U^k(R)} ||F_q||_{U^k(R)}.

Indeed all increment multipliers on the distinguished factors are units, so each squared conditional mean is precisely its U^k power. Taking the appropriate root yields the product, with constant 1 for 1-bounded factors. Factors may be scaled by fixed constants to meet this bound. This works on the composite cyclic ring, not because it is a field but because every needed determinant is a unit.

Both centered F_i are supported on [1,N], so the unique integer lift in the source gives ||F_i||_{U^k(R)}^{2^k} <= C_k B. Multiply the product by q^2=O_k(N^2) to obtain error O_k(N^2 B^(2/2^k)). For k>=3, 1/4>=2/2^k, so the single-center terms obey the same bound. For k=2 the same single-center argument gives B^1/4, no claimed gain.

## Consequence: rare exceptional differences at an explicit energy threshold

For fixed c<1/(k-1), denote by D_h the absolute average discrepancy over the N-(k-1)h eligible starts. On 1<=h<=cN, that denominator is >=(1-(k-1)c)N. Therefore for any delta>0

    # { 1<=h<=cN : D_h>delta }
       <= C_(k,c) N B^(1/2^(k-1)) / delta.

The estimate allows a growing accuracy requirement delta_n tending to zero slower than B^(1/2^(k-1)). For any fixed finite box of label tuples, summing finitely many such bounds gives the same energy exponent for total variation on that box, plus the genuine product tail and its sampled mass (the latter controlled by the box complement). No uniform rate in a growing label box is inferred.

A fixed difference h=1 can remain exceptional, as the source explicitly shows for P(5); the weighted h average cannot force short-shift independence. And there is no fixed-start Collatz consequence.

## Archive and peer lenses

- [Three-strand Pascal and Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) distinguish a genuinely different marked strand from multiplying the old strand's weight. Here the second centered strand gives a second Gowers norm only because its base is conditionally independent.
- [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) similarly tracks different interaction orders rather than fitting a single aggregate. The one-center and two-center terms need different estimates.
- [Bounded/far decorrelation split](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates keeping exceptional regimes separate from bulk decorrelation, not inferring pointwise small errors from averaged cancellation.
- [Lagrange's bit-reversed cut bound](https://github.com/eliottcassidy2000/each-problem/commit/35739a4da319b534c667ff464e3ab982d1c83b94) prices conditional exceptional prefixes. Our bound likewise prices the exceptional difference set but does not transfer its stopping-time model to ordinary progression marks.

This is a conditional source-method sharpening on averages, not a proof of ordinary integer convergence.
