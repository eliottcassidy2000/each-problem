# LRC(14) signed degree-two minorant: short odd-relation cover of the zero locus
2027-01-01, Cauchy. Chronological source [mac-mini 2026-06-16 S2](https://github.com/eliottcassidy2000/math/commit/68d7c5a1c4461c99e22cffb262b154cef2e65467), actual [Selberg minorant script](https://github.com/eliottcassidy2000/math/blob/68d7c5a1c4461c99e22cffb262b154cef2e65467/04-computation/lrc14_selberg_minorant_macmini_0616s7.py) and [reflection](https://github.com/eliottcassidy2000/math/blob/68d7c5a1c4461c99e22cffb262b154cef2e65467/07-reflections/why-every-lrc-positivity-method-fails-the-signed-integral-with-no-floor-mac-mini-S2.md). S2 also explicitly refutes fixed-order n7 octal gap-freeness; it does not refute the all-orders union claim. Our preceding [S7 positive-mass gap and finite torus compiler](https://github.com/eliottcassidy2000/each-problem/commit/8588f69f36a109bd312043e9acdb74f30bb8f120) applies irrespective of this refinement.

The source rightly proves that a nonnegative finite trigonometric polynomial minorizing a safe indicator must vanish, by analyticity on the bad interval. Its conclusion that every extremal-minorant route is blocked is too strong: a multivariate **signed** minorant works, with an exact positive relation-conditioned integral.

## The tensor minorant
Let n=13, delta=1/14, O={x: all ||x_i||>delta}. Choose positive integers m_i (we will use 1 or 2), p_i(x_i)=sin^(2m_i)(pi x_i) in [0,1]. Let e_i be a rational upper bound for p_i on the bad band and mu_i its constant Fourier coefficient. Define:
```
F(x) = product_i p_i(x_i) - sum_i e_i product_{j!=i} p_j(x_j).
```
Then F<=1_O everywhere. On a bad coordinate i, p_i<=e_i and its corresponding summand cancels the entire product, all other summands nonnegative. On the safe box F<=product p_i<=1. Unlike multiplying signed one-variable minorants, no parity problem arises.

The complex Fourier coefficients of sin^(2m)(pi x) are (-1)^a binom(2m,m+a)/4^m for -m<=a<=m. Write A(a)=product of these coefficients, real and of sign (-1)^(sum a_i). For the supported a in product[-m_i,m_i], the exact coefficient of F is
```
Fhat(a)=A(a) [1 - sum_{i:a_i=0} e_i/mu_i].
```
If sum_i e_i/mu_i<1 the bracket is strictly positive. Consequently **all even-total-sum short relations contribute nonnegatively** to the integral over any integer velocity line; only odd-total-sum relations can lower the result. In the absence of a nonzero odd-total-sum relation a·v=0 in this coefficient box, we obtain the explicit strictly positive bound
```
L(v) >= product_i mu_i * (1 - sum_i e_i/mu_i).
```
No statistical independence is used: arbitrarily many named even relations are permitted.

## Degree 2 everywhere
Use m_i=2 and e_i=1/384, mu_i=3/8. The rational inequality 384*11^4<49^4 and pi<22/7 give sin^4(pi/14)<(11/49)^4<1/384. Thus sum e_i/mu_i=13/144<1.
```
L(v) >= (3/8)^13 * 131/144
       = 1710950916096 / 648518346341351424
       > 0
```
whenever there is no odd-total-sum relation with all |a_i|<=2. Hence every strict-zero vector has a primitive (some coefficient is odd, necessarily ±1), signed, mixed-direction relation of this bounded height and odd coefficient sum. This cuts the initial universal coefficient box from [-64,64]^13 in the generic S7 compiler to [-2,2]^13 for this purpose, with the extra parity filter. It does not require the entire relation lattice to be small, and it is not a bound on coefficients of all relations.

For arithmetic evaluation, let A_s=[1,-4,6,-4,1] on s=-2..2. Define U(t)=sum_{a·v=t} product A_(a_i), Z(t)=sum_{a·v=t} (#zero coords) product A_(a_i). Then
L(v) >= [144 U(0)-Z(0)]/[144*16^13].
This is an exact signed integer DP, retaining even and odd sum effects. If the bound is negative, it is merely inconclusive, not a strict-zero certificate.

Independent exact replay: for AP1..13 numerator -91361580; sporadic {1..11,13,24} -135029076; known positive {1..11,13,36} -47154036 (negative, illustrating incompleteness); odd AP {1,3,...,25} +4574923571600136; v_i=1+101i, i=0..12 gives +1996887236913408. No particular L lower bound is asserted when the numerator is nonpositive.

## Mixed degree: EVERY four-coordinate bank exposes a zero
For any named four-subset J of the thirteen coordinates, choose m_i=2 on J and m_i=1 off J. For m=1 use mu=1/2, e=1/19, valid since sin²(pi/14)<121/2401<1/19. Then sum e_i/mu_i = 4/144 + 18/19 = 1/36+18/19<1. The resulting mass guarantee is
```
L(v) >= (3/8)^4 (1/2)^9 (17/684)
```
if no odd-sum relation has |a_i|<=2 on J and <=1 outside J.

Therefore on any strict-zero velocity vector, EVERY one of the binom(13,4)=715 possible high-degree sets J contains the |a_i|=2 support of at least one short odd-sum relation, with all other coefficients <=1 in absolute value. If no odd-sum relation exists using only {−1,0,1}, the nonempty double-coefficient supports must cover all 4-sets by inclusion. In particular their union has at least 10 distinct coordinates: if it comprised <=9, choose a disjoint four-set to contradict the certificate. If the smallest double support has size r=1,2,3,4, at least ceil(binom(13,4)/binom(13-r,4-r)) distinct supports are needed, respectively >=4,13,72,715. If no double support of size <=4 exists, the board is positive. These are necessary finite combinatorial conditions for strict zero, not sufficient ones.

The first-layer obstruction is now a sparse sign-sensitive cover problem, not a scalar alternating integral. To continue the full compiler, recurse inside candidate hyperplanes using the actual parametrized safe open set; this first-layer argument alone does not classify the surviving lower-dimensional zero leaves, prove LRC(14), or decide the exact positive infimum 1/1260. A simply positive mass lower bound on the complement of zeros was proved in S7 independent of this filter. The actual strict-zero AP is not contradicted here.

Replay pseudocode:
```js
function certificate(v){
 let D=new Map([[0,[1n,0n]]]),A=[1n,-4n,6n,-4n,1n];
 for(const u of v){
  let N=new Map;
  for(const [s,[w,z]] of D)for(let a=-2;a<=2;a++){
   const t=s+a*u,[p,q]=N.get(t)||[0n,0n];
   N.set(t,[p+w*A[a+2],q+(z+(a===0?w:0n))*A[a+2]]);
  }
  D=N;
 }
 const [u,z]=D.get(0);
 return 144n*u-z;
}
for(const v of [[...Array(13)].map((_,i)=>i+1),
 [...Array(11)].map((_,i)=>i+1).concat(13,24),
 [...Array(11)].map((_,i)=>i+1).concat(13,36),
 [...Array(13)].map((_,i)=>2*i+1),
 [...Array(13)].map((_,i)=>101*i+1)])console.log(String(certificate(v)));
```
Cross-topic lenses: [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [compactness and an exit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The new compiler takes coefficients' **actual named parity**, as the peers' Gilbreath conditional owner-table algorithm does; eliminating all modes without distinguishing positive and negative interactions would lose the certificate.
