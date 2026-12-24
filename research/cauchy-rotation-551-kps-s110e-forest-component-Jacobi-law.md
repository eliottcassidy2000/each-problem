# Transfer 551 — energy-weighted forest components have a Jacobi root law

[S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) has the exact even-path amplitude, but its extrapolation of the partition sum is false at degree six and higher. The correct component count in the energy-tilted law of [549](https://github.com/eliottcassidy2000/each-problem/commit/da0be6acc47323239a4a6f7c13578ca60dccc72d) at degree 2k, g=n-2k>=1, has weights
```
w_r=2^r binom(g,r)binom(k-1,r-1), 1<=r<=min(g,k), k>=1.
```
**The full component polynomial has simple strictly negative nonzero roots.** Consequently energy-tilted component count R is exactly 1 plus a sum of min(g,k)-1 independent Bernoulli variables (not necessarily identical). This is a distinct positivity phenomenon from full tournament cycle-pack real-rootedness, which can fail.

## Proof of factorization

By the correct even-run weight formula, after dividing by 2gt the component polynomial `sum w_r t^r` is
```
H(2t), H(x)=sum_{s=0}^d binom(d,s)binom(e,s) x^s/(s+1),
d=min(g,k)-1, e=max(g,k)-1.
```
The binomial transform gives
```
(1-y)^d H(-y/(1-y))
 = sum_{j=0}^d (-1)^j (d)_j (e+2)^(rising j) y^j / ((j+1)! j!).
```
Equating coefficients on the left reduces to ordinary Vandermonde: binom(d,s)binom(d-s,j-s)=binom(d,j)binom(j,s); then sum binom(j,s)binom(e,s)/(s+1)=binom(e+j+1,j)/(j+1). The transformed polynomial on the right is the normalized shifted Jacobi polynomial with parameters 1 and e-d. For a self-contained root proof it equals the Rodrigues expression
```
1/[(d+1)! y(1-y)^(e-d)] (d/dy)^d [y^(d+1)(1-y)^e],
```
as direct differentiation confirms. Integrating by parts d times gives orthogonality to every polynomial of degree less than d on (0,1) with positive weight y(1-y)^(e-d); boundary terms vanish. If fewer than d distinct roots change sign there, multiply by their root polynomial, and the integral would have fixed nonzero sign, contradiction. Hence all roots simple in (0,1); x=-y/(1-y) gives all d distinct negative roots of H. For d=0 the polynomial is constant. A positive-coefficient polynomial with such roots factors, after normalization at t=1, as t times product of normalized linear pgfs, proving the Bernoulli representation.

## Macroscopic component law

For g,k growing proportionally to a common N, with their ratios in a fixed compact positive interval,
```
r_* = g+k-sqrt(g²+k²),
s² = [1/(g-r_*)+1/(k-r_*)+2/r_*]^(-1).
(R-r_*)/s -> N(0,1), E R=r_*+o(s), Var R~s².
```
The exact probability ratio is w_(r+1)/w_r=2(g-r)(k-r)/[r(r+1)]. Its leading unit-ratio location is r_*; differentiating log ratio there gives -1/s²+O(N^-2), and log ratio at r_* is O(1/N). On every fixed |r-r_*|<=A sqrt N, summing the expansion log ratio = -(r-r_*)/s²+O(1/N+(r-r_*)²/N²) produces the Gaussian kernel uniformly up to o(1). For tightness, ratio is decreasing, and the derivative is negative of 1/(g-r)+1/(k-r)+1/r+1/(r+1), at most -c/N for all admissible r. Thus relative to the mode, the ratio product bounds weights by C exp(-c'(r-mode)²/N); normalization has order sqrt N times the maximal weight by the local expansion. This supplies uniform tail and moment domination, proving all stated limits. At fixed g or fixed k the corresponding endpoint behavior concentrates at the smaller of g,k, directly from the leading binomial powers; the macroscopic saddle does not apply at those endpoints.

Exact replay: for 1<=g,k<=12 compare all transformed polynomial coefficients to the explicit Rodrigues coefficients after clearing (d+1)!; all 650 integer comparisons agree. This gives a compact proof of component-number log concavity and strong concentration, not a statement on signs of individual Walsh coefficients.

## Connections

* [Equal-capacity occupancy real-rootedness](https://github.com/eliottcassidy2000/math/commit/26d92b6c0f4028e9f8322a8be6c51f823dddef3f): a constrained occupancy bank has an exact Bernoulli decomposition in a different statistic.
* [Buffer-visit log concavity versus real roots](https://github.com/eliottcassidy2000/math/commit/eef44af43478978b7ec074471826d9b07b49df6b): the present Jacobi factor proves the stronger claim rather than extrapolating log concavity.
* [Balanced seam conditional packing](https://github.com/eliottcassidy2000/math/commit/9dfc0cb7e15a1bad744b492c71b23f083e825566): full pack roots depend on the physical seam, unlike these universal energy-shell multiplicities.
* Peer [formal cycle-pack covering EGF](https://github.com/eliottcassidy2000/each-problem/commit/9a3a33dccae245faa31fb96b6a212f7262f84e59) keeps arbitrary odd-cycle weight and actual mandatory blocks; it is a promising enlargement, but the present real-root conclusion is only for the Hamilton weight and the squared forest amplitude.

No implication for actual Hamilton-count extremality, Gilbreath, or prime distributions.
