# Nov10 Opus S91: explicit polynomial conductor-dependent twist contraction by paired words

Status: proved for every odd modulus and nonzero additive character, with explicit finite-block operator norm bounds. This is a **modulus-dependent** spectral gap and does not settle HYP-9660(B)'s conjectured uniform 0.93204 rate. The by-value prime-power gap left in S91 was subsequently settled by THM-5134, as the addendum records; we do not re-claim it.

Source [THM-5128(B)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) and [HYP-9660(B)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9660-local-densities-beyond-one-root-change-two-changes-uniform-gap-sign-of-ap-two-apex-bias-at-three.md). S91 uses a fixed-modulus Gelfand constant. The following elementary paired-path construction replaces that implicit dependence by an explicit polynomial mixing-time bound; it is deliberately weaker than a modulus-independent rate.

Let m≥3 be odd, k≠0 mod m. Use old state (eta,beta)=(h mod m,h mod 2) and twisted transfer
```
(T_k f)(eta,beta)=f(2eta,0)+e(k(eta+beta) inv2/m) f(2eta+1,1)
```
where inv2=(m+1)/2 modulo m. Let L=ceil(log_2(2m)), B=L+1, and d be the distance of k inv2/m from the nearest integer (0<d≤1/2). We prove
```
||(T_k/2)^B||_infty <= 1 - (m/2^B)(2-2 cos(pi*d/2))
                         <= 1 - 1/(8m^2).
||(T_k/2)^r||_infty <= (1-1/(8m^2))^floor(r/B).
rho(T_k)/2 <= (1-1/(8m^2))^(1/B).
```
The norm is the induced complex row-sum norm; the bound is valid for arbitrary initial and terminal vectors in that operator norm, not only for sums over full words.

## Proof: same endpoint, divergent phase in one of two children

For every starting state pair the L-digit suffix w (with leading zeros) with w+m, for w=0,...,m-1. They are all available since 2m≤2^L. The two intermediate states have identical eta modulo m but opposite beta, because m is odd. Append 0 to each, or append 1 to each. Within each of those two pairs the terminal state is identical (eta matches, beta is the appended digit). Let R_0,R_1 be the ratios of the two unit complex path weights for the two choices. The last 0 adds no phase; the last 1 adds a phase whose difference on the two intermediate states is ±k inv2/m. Thus R_1/R_0=e(±k inv2/m). Their circular separation is 2pi*d. At least one of R_0,R_1 is at circular distance ≥pi*d from 1. In that pair, summing its two unit complex path weights costs at least 2-2cos(pi*d/2) compared with summing absolute magnitudes.

For distinct w these are disjoint word pairs, even if some terminal states coincide. For any fixed initial row of T_k^B group the entries by these disjoint pairs and then sum over each endpoint; the triangle inequality cannot erase the cancellation savings. There are m such savings among 2^B full words. Division by 2^B proves the first bound, with no hidden dimension constant. Since L is minimal, 2^B<8m. Also 2-2cos(pi*d/2)≥d² for d≤1/2, by 1-cos x≥2x²/pi², and d≥1/m. This gives the second bound. Submultiplicativity with ||T_k/2||∞=1 proves the all-r statement; taking r-th roots proves the spectral bound.

An alternative refinement groups both last-bit pairs: |1+R_0|+|1+R_1|≤4 cos(pi*d/2) (maximize by locating their separation symmetrically about 1). It doubles the cancellation loss and improves the last two crude bounds to 1−1/(4m²). To see this, select signed angles θ0,θ1∈[-pi,pi] for the ratios, so |θ0-θ1|≥2pi d; the two absolute cosine terms are 2cos(θi/2), nonnegative, and concavity yields ≤4 cos((|θ0|+|θ1|)/4)≤4 cos(pi d/2). Either bound suffices for the explicit mixing-time conclusion.

## Uniform prefactor for arithmetic cells

On a cell with r free binary digits, fixed top digits specify an initial state and fixed bottom digits specify a terminal unit phase. Any joint Fourier character with k≠0 in q is therefore bounded by
```
2^r (1 - 1/(4m²))^floor(r/B).
```
For k=0 but nonzero Fourier character of h modulo m, the r free digits run through an interval of 2^r consecutive integers before the fixed bottom word; multiplication by its power-of-two scale is invertible mod m. A geometric sum is bounded by m (uniform in the number of fixed digits). Fourier inversion gives unnormalized error ≤m+2^r exp(-floor(r/B)/(4m²)) for every fixed residue pair (x,y) mod m; the invertible linear change from (h,q) is valid because m is odd. In particular free-block length O(m² log m·log(1/epsilon)) gives absolute error epsilon in the empirical residue-pair probability after allowing the m/2^r term (relative error against the expected probability 1/m² requires replacing epsilon by epsilon/m²). Constants here are explicit and independent of the modulus except for the displayed powers and log; this is a quantitative bridge for region counting, not the strong uniform gap or a large-modulus singular-series theorem.

124,390 paired-transition identities were replayed exactly for all odd m≤71, every initial (eta,beta) and every w in 0..m-1, checking the coincident child states and the difference of q increments between 0/1 children. The proof is all-order and does not depend on spectral approximations. It does not establish sharpness of the rate and indeed is far weaker than the small-modulus numerical rates.

## Archive and peer connection
The paired suffix uses the same first-hit distinction as S229 CRT binary digits (identical endpoint vs marked carry), S237's exact two-bit observer (the parent parity is invisible after one write but changes a continuation), and S236's reset/contraction clock (finite block rather than scalar trend). The recent peer's exact three-mark gate (ff5a0bb9221fc25600c1c172519f54af34516dd6) similarly distinguishes named retained bits from marginal path counts. A Collatz finite residue bank can retain matching vertices while losing real height; here the two colliding digit paths actually have distinct phase receipts, enabling a rigorous cancellation before any limiting distribution. This is a small explicit information/resource bound in the arithmetic tensor dictionary; true density-one coverage and the uniform spectral rate remain open.
