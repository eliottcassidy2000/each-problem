# Bounded physical carry error at linear endpoint precision

This strengthens the [sqrt-scale Rees carry coupling](https://github.com/eliottcassidy2000/math/commit/10c67c1291774bf42598c5f35845be38c94ca39d) reported by Ramanujan, using the source's original endpoint rectangle proof rather than a small reserved suffix. It also addresses a different part of [Lagrange's thin joint law](https://github.com/eliottcassidy2000/each-problem/commit/0f9995092d4e89d9aa91edb1477d75a37966b748) and complements [fixed-modulus carry disclosure](https://github.com/eliottcassidy2000/each-problem/commit/e0df06e335af9e3f8d986d7a94aca907a5adc561).

Let a uniform composition of m into k parts satisfy κm<=k<=(1−κ)m, κ fixed. In the notation of Plasma's pinned [uniform compositions theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L1199-L1410), put S=W_k/3^k, Q=floor(S), Y=[W_k]_(3^k). There is a positive constant b depending on κ and a fixed independent real noise Z with Schwartz probability density, such that for all precisions p<=bm:
```
TV((Y mod 2^p, S+Z), U_p × Law(S+Z)) = O_A(m^-A)
```
for each fixed A, with U_p uniform. In particular there is a coupling of the actual (Y mod2^p,Q) with (U_p,Q') where Q' has the actual carry law and is independent of U_p, for which
```
Pr(Y mod2^p != U_p)=O_A(m^-A),
E|Q-Q'|=O(1),
Pr(|Q-Q'|>1+2t) <= O_A(m^-A)+2Pr(|Z|>t)  (t>=0).
```
The carry error is bounded uniformly in m, and its tail is faster than any inverse power of t apart from a superpolynomial-in-m exception. Therefore for any bin width w=w(m) tending to infinity, shared independent uniform dithering of the carry bins yields TV to an independent uniform endpoint and actual dithered-bin marginal O(1/w)+O_A(m^-A), even at positive linear precision. Exact unit carry slices still need separate work.

## 1. Small real twists of the endpoint rectangle

Use the source's product law with e_0=1 and bias α=k/m on the rest, and count event A={J_m=k}. As in the source, Pr(A)>=c_κ m^-1/2. On every profile, swapping a mixed pair changes just one ranked summand of S, and its real change ΔS has magnitude <1. All other summands, including their ranks, are unchanged. Consequently the twist exp(2pi i t S) factors across mixed orders after conditioning on the profile, with pair increment t ΔS.

For the original endpoint residue/position test use Plasma's index formula F_a and its character frequency h at precision ell=p. On a useful mixed pair, ||mu_j(h)||>=eta=4^-5. For |t|<=eta/2, the combined character
```
exp(2pi i (h F_0/2^(m+p)+t S))
```
still changes phase by circle distance at least eta/2 on that pair. Hence its exchange contraction is at most a fixed psi'<1. All pairs are safe for A, and the source proof of its exchange bound now applies verbatim with psi' in place of psi. The source frequency-sum proposition, with constants decreased as necessary, yields
```
sum_profiles sum_{1<=|h|<=2^(beta m)}
 |E[1_{A,pf} exp(2pi i(h F_0/2^(m+p)+t S))]|
    = O_A(m^-A)
```
uniformly |t|<=eta/2, where pf denotes the profile (to avoid confusing it with the integer precision p). This small real twist does not require any arithmetic approximation of t, unlike the fixed-period carry test.

For each residue r of Y, the source index formula identifies Y mod2^p=r with an arc of length 2^-p for F_0/2^(m+p), translated by a profile-dependent shift. Apply its smoothed upper and lower Fourier arc bounds. Although the twist is complex, use the upper approximation f+ for the weighted expectation: the absolute approximation error is at most E[1_{A,pf}(f+−f−)] because the twist has modulus one. The **untwisted** source sum bound controls this gap to O(2^-p m^-A) after summing profiles, uniformly in the arc translations. For the weighted f+ Fourier expansion, the zero-frequency term is its mean times E[1_{A,pf}e(t S)] and the nonzero terms are controlled by the preceding twisted estimate. The coefficients and smoothing error are exactly as in the source rectangle proof after dividing by arc length, with b=beta/4 or smaller. The translation changes only coefficient phases. Thus the error summed over profiles is O(2^-p m^-A), uniformly over r and t in the fixed small interval. After the polynomial conditioning cost and summation over all r, this gives
```
sum_r |E[e(tS) 1{Y mod2^p=r}] - 2^-p E[e(tS)]|
      = O_A(m^-A),  |t|<=eta/2.
```
The expectations hereafter are under the uniform composition law. This is a Fourier bound for the discrete endpoint jointly with a real coordinate, not just the marginal distribution of either one.

## 2. Add band-limited noise, then couple

Choose a fixed nonzero smooth compactly supported function on frequency space, supported in [-eta/4,eta/4]. The squared modulus of its inverse Fourier transform, normalized to integral one, is a Schwartz probability density with Fourier transform supported in [-eta/2,eta/2]. Use this density for Z, independent of the composition. For each endpoint residue r the joint law of r and S+Z has a continuous density g_r; let g=sum g_r. By Fourier inversion and the preceding sum bound,
```
sup_s sum_r |g_r(s)-2^-p g(s)| = O_A(m^-A).
```
No factor 2^p arises: the sum over residues is already inside the Fourier-transform error estimate. Since 0<=S<k<=m, outside [-m,2m] the marginal mass of S+Z is bounded by Pr(|Z|>m), faster than any inverse polynomial. Integrating the uniform density bound over this O(m) interval and bounding the tails by their marginal mass proves the TV claim.

Use a maximal coupling of (Y mod2^p,S+Z) with (U_p,Stilde') under the independent product law, with failure probability O_A(m^-A). Lift this coupling to the original S,Z and to S',Z' on the other side using the respective conditional laws given the smoothed variable, with S'+Z'=Stilde'. Because the second side has independent U_p, this lift can be sampled without using U_p, and S' has the same law as S with independent Z' of the same noise law. Let Q'=floor S'. On coupling success,
```
|Q-Q'|<=1+|S-S'|<=1+|Z|+|Z'|.
```
On failure the carry discrepancy is at most k. This proves the displayed expected and tail bounds, using E|Z| finite and choosing A large. If D is an independent uniform dither in [0,w), then floor((Q+D)/w) differs from floor((Q'+D)/w) with probability at most min(1,|Q-Q'|/w) conditional on Q,Q'. The coupling therefore gives the claimed dithered coarse-bin TV error. One may retain D itself in the comparison, since it is shared and independent of the second-side U_p.

## 3. Scope

The real noise width is a constant determined by the source usefulness threshold, not arbitrarily small. Hence we cannot send the smoothing scale to zero to deduce independence on exact integer carry slices. The result is strong enough for every growing carry-bin width, at genuinely linear endpoint precision. It is compatible with W=Y+3^kQ, and does not claim that W and Y are jointly independent, or that the original carry has a Gaussian distribution. No new time origin or orbit regeneration.

Archive lenses: [residual factorization](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe) motivates separating the residual coordinate without deleting it; [witness attainment](https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20) suggests a deterministic bounded test before integration; [absolute spectral residual and Beurling-Selberg](https://github.com/eliottcassidy2000/math/commit/b9110ba7695d3870689c78941b24bb725b9a2212) prompts the compact-frequency smoothing and summing errors before inversion. The actual inputs are the source character estimates and the bounded real swap increment. These are composition laws, not a proof of ordinary Collatz convergence.
