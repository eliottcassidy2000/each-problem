# KPS 2026-11-09 S20: exact DISTINCT dyadic-cone count and the leading-edge height profile

Cauchy chronological rotation 93/5413. Source [S20 dyadic cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/PROOF.md), Section3. Its exhaustive order≤8 Q-dyadic strong inventory gives (H,log2 Q)=(5,5),(19,8),(217,12),(223,12),(599,13). These are known actual strong blocks. A source above their ordered join produces a cone count h+2^K whenever K exceeds the total Q exponent. S20 proves the binary-prefix-10 window; here we count the distinct values of this specific infinite product bank exactly.

Let w=(5,8,12,12,13), b=(5,19,217,223,599). For a∈Z_≥0^5 choose one block for each factor (padding by transitive vertices cannot improve the Q budget). Then
```
h(a)=prod_i b_i^a_i,
K≥1+w·a,
N(a,K)=2^K+h(a).
```
The empty core h=1 is allowed (singleton source). Because h≤2^(K−1), the dyadic leading bit determines K uniquely. The five factors are multiplicatively independent: 217=7·31 while 5,19,223,599 are distinct primes, so h determines a uniquely. Thus (a,K)↦N is INJECTIVE as an integer count. This is unlike a generic word or address census and requires no unproved conjecture about collisions.

## 1. Exact dyadic endpoint quasipolynomial

For integer L≥0 let F(L) count all values in this bank up to 2^(L+1)−1. Every K≤L is entirely included and K>L is excluded. Hence
```
F(L)=sum_{K=1}^L #{a≥0:w·a≤K−1}.
sum_{L≥0} F(L) z^L = z / [(1−z)^2 prod_i(1−z^w_i)].
```
This rational function gives an exact quasipolynomial eventually (indeed its partial fractions give it for every L≥0), period dividing lcm(5,8,12,13)=1560. At z=1 there is pole order7. The product P=prod w_i=74880 and sum(w_i−1)=45, so expansion around z=1 gives
```
F(L)=1/P [binom(L+6,6)+(43/2)binom(L+5,5)] + O(L^4).
```
All nontrivial roots of unity have pole order at most3 (only 8,12,12 share order2 or4), so the nonconstant-period part has degree at most2. The leading two binomials come from the exact identity (1−z^w)^(-1)=[w(1−z)]^(-1)(1+(w−1)(1−z)/2+O((1−z)^2)) and the factor z. Thus at arbitrary large X the distinct-value census has leading term
```
(log2 X)^6 / (720·74880) + O((log X)^5).
```
Indeed the incomplete last dyadic window contains O(L^5) values. This sharp logarithmic-power count is for the certified five-factor bank, not the entire dyadic cone family with unrestricted cores.

## 2. The last-window boundary is exponentially narrower than half a window

Let beta_i=log2(b_i)/w_i, beta=max beta_i=log2(599)/13≈0.709724<1. For any feasible a at K, log2 h(a)≤beta(K−1). Thus all bank values at K fit already under 2^K+2^(beta(K−1)). The inherited universal upper endpoint 3·2^(K−1) is very loose for this bank: its relative occupied width tends exponentially to zero.

For fixed u≥0 and X=2^L+2^(uL), with u<1 so no next window enters, the number in the LAST window alone has a sharp fifth-order boundary profile:
```
#last = L^5/P · Vol{z_i≥0, sum z_i≤1, sum beta_i z_i≤u} + O(L^4).
```
Volume means ordinary five-dimensional Lebesgue measure. This follows by changing variables z_i=w_i a_i/L in the exact two inequalities and counting lattice cells. The constraints become sum z_i≤1−1/L and the displayed height cutoff. The boundary is a union of finitely many hyperplane faces in a bounded simplex, so cells straddling a face number O(L^4); the displacement 1/L of the first face costs O(L^4) as well. The volume is zero at u=0, equals 1/120 at u≥beta, and is a continuous piecewise polynomial of degree at most5 between the knots 0,beta_i; only the exact volume expression is needed here. It measures the genuinely distinct counts and not an address distribution.

Checks: simple coin DP over weights5,8,12,12,13 and cumulative sum gave F(10)=17, F(20)=106, F(30)=404, F(50)=2908, F(100)=67682, F(200)=2374098, F(300)=21716008. Factor primality for 223,599 is verified by trial division up to their square roots. The all-order injectivity and rational generating function prove the result; finite DP is a control.

## Crosswalk

* S219 [unique signed factor clocks](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea) supplied the lesson to inspect primitive-factor independence before counting words. Here the explicit prime supports make the census genuinely injective.
* S221 [actual program pressure](https://github.com/eliottcassidy2000/each-problem/commit/b37d9a8823b7ad4f8796ae20282ee45874afa1b1) handles a variable positive matrix language; this different fixed-factor bank has a rational lattice census instead of a pressure exponent.
* S224 [smooth-plane SCC coefficients](https://github.com/eliottcassidy2000/each-problem/commit/c46f0e7e51c17ca6d53f4c701f7b5c2c10158b5e) distinguishes ordered products from distinct numerical values. Here we intentionally count the latter and remove ordering multiplicities.
* Peer [S6009 free +2 seam height census](https://github.com/eliottcassidy2000/each-problem/commit/0d306c3efcd0730402b02bdf96c79301d239695d) counts named addresses with possible scalar collisions; this bank's injectivity provides an exact contrast. Peer S438's score-fiber measure gap cautions against transferring this unweighted count to presentation measures.

Next: consider new dyadic-response cores with unbounded factor support; a fixed finite product bank is far too thin. The Pillai non-chaining obstruction and old-root rerooting question remain as in S20. Chan–Pak remains open.
