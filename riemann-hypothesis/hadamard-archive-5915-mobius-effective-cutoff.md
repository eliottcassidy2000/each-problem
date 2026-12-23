# Möbius-signed square/cube gluing cuts the effective five-four height by 48 decades

Source: [S5915 outgoing prime knots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_five_four_outgoing_knots_20261208/README.md), [S5914 Pythagorean dilation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_dilation_half_prime_pythagorean_20261208/README.md) and [S5916 compact fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_four_five_compact_filter_20261208/README.md).

**Conditional theorem.** On RH, for every X≥10^12 and λ≥5/4, F(λX)−F(X)>1/(6000√X), with F(X)=Σ_{p≤X}(X−p)log p/X². For each prime p≥(5/4)10^13, 16A(p)−25A(4p/5)>0.01p^(3/2). The archive's analogous real cutoff was 10^60. This improvement is conditional, not an RH proof. No new zero ordinate or finite prime check is required.

## 1. Signed correction rather than absolute higher-power penalty

Let B_k(X)=∫_1^X ψ(t^(1/k))dt. Exactly A(X)=Σ_{k≤log_2 X} μ(k)B_k(X) by Möbius inversion of ψ into θ. For k≤7 and X≥2^k, integrate the usual ψ explicit formula from 2^k (the earlier integral is zero). On RH,
```
B_k(X)=k/(k+1) X^(1+1/k) − Σ_ρ k X^(1+ρ/k)/(ρ(ρ+k)) + R_k(X),
|R_k(X)|≤4X.
```
Indeed the lower main term has magnitude ≤2·2^k, the lower zero term ≤k C sqrt(2)·2^k where C=Σ|ρ|^-2<.046192, and the integrated log(2π) and trivial term cost ≤3(X−2^k); their sum is bounded by 4X for k≤7. The absolutely convergent integrated zero series follows from the standard integrated explicit formula (equivalently truncate symmetrically before integration). For k≥2 the upper zero contribution is bounded by k C X^(1+1/(2k)), since |ρ+k|≥|ρ|. Keep the k=1 zero term exactly as in the source; retain k=2,3,5,6,7 main terms. The fourth, eighth and ninth terms vanish by μ. The signed main contribution of k=3,5,7 to √X(F(λX)−F(X)) is positive; k=6 is negative but small. No need to pay the whole cube correction as an error!

The uniform lower bound for the added main terms beyond k=2 is
```
(3/4)(1−λ^(-2/3))X^(-1/6) − (6/7)X^(-1/3)
≥ (1/10)X^(-1/6) − X^(-1/3).
```
Here (4/5)^(2/3)<13/15 by rational cubing. The residual at each argument Y≥10^12 has normalized absolute bound E(Y)+T(Y), where
```
E(Y)=24Y^(-1/2)+C Σ_{k=2,3,5,6,7} k Y^(-1/2+1/(2k)),
T(Y)=log Y Σ_{k=10}^{19} Y^(-1/2+1/k)/k
       +(log Y)^2/(20 log 2)·Y^(-9/20).
```
For T use 0≤ψ(u)≤u log u, B_k(Y)≤Y ψ(Y^(1/k)), and at most log_2 Y indices k≥20; including vanishing μ terms only enlarges the bound. For the difference at X and λX, the normalized residual is at most 2(E(X)+T(X)), because each summand decreases above 10^12 and λ^-1/2≤1.

## 2. Exact height certificate

S5915's rational 24-ordinate replay gives margin >.0006 on a grid with spacing ≤10^-4 and endpoints included, and Lipschitz constant <4. The nearest grid point is at distance ≤.00005, hence the continuous margin is >.0004 (the source used a weaker .0002). Above 4/3 the archive's phase-blind bound >.0031 suffices. All of this uses the same enclosed ordinates as the archive, not a new computation of zeta zeros.

At X0=10^12, the directed integer replay below gives E<.000140, T<.000402 and in fact 2(E+T)+X0^-1/3<.001181. The cubic credit is ≥.001. Every term in (2(E+T)+X^-1/3)·X^(1/6) decreases at least as X^(-1/12), by log differentiation: the slowest exponent is k=2, exactly −1/12 after rescaling; the log term exponents are ≤−7/30 with a single 1/log X derivative, tail exponent −17/60 with two such terms. Hence at all X≥X0 the net penalty is <.000181, and subtracting it from .0004 leaves >1/6000. At X≥10^13, the entire error including k=6 loss is absorbed by the cube credit because 10^(-1/12)<5/6 and .001181·5/6<.001. At λ=5/4 the direct grid margin >.0006 therefore holds for X≥10^13. With X=4p/5 the knot expression is 16p²(F(p)−F(X)), yielding >.0096√(5/4)p^(3/2)>.01p^(3/2).

```js
let W=10n**18n;
function root(k,p){ // ceil W * 10^(-6+p/k)
 let lo=0n,hi=W,K=BigInt(k),num=W**K*10n**BigInt(p),den=10n**(6n*K);
 while(lo<hi){let m=(lo+hi)>>1n;if(m**K*den>=num)hi=m;else lo=m+1n}
 return lo;
}
let ceil=(a,b)=>(a+b-1n)/b;
let E=24n*10n**12n;
for(let k of [2,3,5,6,7])E+=ceil(BigInt(k)*46192n*root(k,6),1000000n);
let T=0n;
for(let k=10;k<20;k++)T+=ceil(28n*root(k,12),BigInt(k));
T+=ceil(784n*100n*root(20,12),20n*69n);
let P=2n*(E+T)+W/10000n;
if(!(E<140n*10n**12n && T<402n*10n**12n && P<1181n*10n**12n))throw Error('height');
if(!(10n*5n**12n>6n**12n && 1181n*5n<1000n*6n && 2197n*25n>16n*3375n))throw Error('credit');
if(!(6n*(400n-181n)>1000n && 96n*96n*5n>100n*100n*4n))throw Error('margin');
console.log(String(E),String(T),String(P));
```
Here log(10^12)<28 and log2>.69; these elementary enclosures also follow from the earlier archive atanh replay. All comparisons are directed rational upper bounds, not floating-point estimates.

## 3. Structural lesson
Euclid S296 divisor tomography resolves shells by inversion before applying a scalar read. Here the identical broad mechanism is literal Möbius inversion on prime-power exponent divisibility; the mixed signs are retained through the difference operation. Three older structures: signed square/cube divisor packets, S5914 radial/angular chord, S5916 physical boundary overlap. The comparison makes the useful upside of a retained mixed coordinate quantitative. The earlier exact prime knot converse still holds at *any* eventual cutoff and forces RH. This does not license asserting RH or trying to verify enough knots beyond a finite range.
