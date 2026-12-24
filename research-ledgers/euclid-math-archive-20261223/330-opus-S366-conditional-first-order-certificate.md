# Rotation 330 | Conditional first-order certificate for arbitrary coprime fillers

Source [Opus S366 THM-1065](https://github.com/eliottcassidy2000/math/commit/880ac438090e18405f3da1c59ee94eea76f3a437) measured required odd Bonferroni level at four scales. Instead of increasing the unconditioned order, read the correlated core exactly and condition on its common physical clock.

Let C be any set of positive distinct integer core speeds with safe mass m(C)>0 at radius 1/14. For L>=1 adjoin r speeds x_i to LC. Write q_i=L/gcd(L,x_i). Then
```
m(LC union {x_i}) >= m(C)*max(0,1-sum_i ceil(q_i/7)/q_i).
```
Indeed, given u=Lt mod1, the time t is uniform over (u+j)/L, j=0,...,L-1. The core is entirely determined by u; the phase x_i t lies on a rotated q_i-grid, every point repeated equally often. An open bad arc of length 1/7 contains at most ceil(q_i/7) grid points (at boundary equality the strict bad condition can only reduce this number). The ordinary union bound within the same physical fiber proves the claim. No independence between fillers is assumed.

For the archive's core C={8,9,10,11,12,13,14} the exact safe mass [computed in pass329](https://github.com/eliottcassidy2000/each-problem/commit/f7344c34ae1b0bad58ef78bd4be9bbd022cba037) is 1461554/5045040. Six arbitrary coprime-to-L fillers, wherever placed, are certified whenever L>6ceil(L/7). This includes the archive's L=7,31,101,331,1009 and every L>=37. Below 37 the exact sufficient list is 7,13,14,19,20,21,25,26,27,28,31,32,33,34,35. The missed scales are merely failures of this uniform conditional bound. Proof of last cutoff: L=7m+r with 1<=r<=6 gives strict inequality iff m+r>6; multiples of seven always pass. Unlike the archive numerical extrapolation this is uniform for all choices of fillers, not just the sampled six.

## Full odd profile of the explicit deterministic family
Pass329's base-b construction has occupancy limit C+Bin(6,1/7) with C distribution numerator (1461554,2538044,913310,15132,56940,4620,3960,51480) over D=5045040. For each odd k define b_k(0)=1 and b_k(c)=-binom(c-1,k) for c>=1. Exact convolution:

| k | limit B_k |
|---|---|
|1| -6/7 |
|3| -150641/360360 |
|5| -2562272/15450435 |
|7| 3241524599/42395993640 |
|9| 1877015849/16487330860 |
|11| 135293231/1177666490 |
|13| 473543496/4121832715 |

Consequently the first certifying odd level is *eventually exactly seven*, and the conditional first-order certificate gives positivity for all sufficiently large bases without counting any six- or seven-fold intersection. Fejer smoothing as in pass327: error at level k at most (sum_{j<=k}j binom(13,j))(1+2 log M)/M. At M=2^24 the B7 error is <= (10322+6*1716+7*1716)*49/2^24 < .096; use M=2^26 to make it <.024, smaller than the positive B7 margin. The same M makes B5 negative; odd partial sums are monotone because pointwise binom(c-1,k) decreases for k>= (c-1)/2, but no such monotonicity is needed: B1,B3,B5 all have negative limiting margin and smaller errors. This gives an explicit bound on bases b>=6*2^26+2.

## Replay
```js
const h=[1461554n,2538044n,913310n,15132n,56940n,4620n,3960n,51480n],D=5045040n*7n**6n;
const bin=(n,k)=>{if(n<k)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};
const expect=[[-6n,7n],[-150641n,360360n],[-2562272n,15450435n],[3241524599n,42395993640n],[1877015849n,16487330860n],[135293231n,1177666490n],[473543496n,4121832715n]];
for(let k=1;k<=13;k+=2){let x=0n;for(let i=0;i<8;i++)for(let j=0;j<=6;j++)x+=h[i]*bin(6,j)*6n**BigInt(6-j)*(i+j===0?1n:-bin(i+j-1,k));let [a,b]=expect[(k-1)/2];console.assert(x*b===a*D)}
console.assert(Array.from({length:36},(_,i)=>i+1).filter(q=>q>6*Math.ceil(q/7)).join(',')==='7,13,14,19,20,21,25,26,27,28,31,32,33,34,35')
```

Three archive lenses: [Hunter exact depletion identity](https://github.com/eliottcassidy2000/math/commit/aa530582f467f3285565b909b5f29ff1796bf6b6) suggests conditioning on what survives; [path-Hunter ledger](https://github.com/eliottcassidy2000/math/commit/cdf7361c7ade9dbc24a55f97c9287f7f07b0c5e2) couples named events; [optimal linear-moment requirement](https://github.com/eliottcassidy2000/math/commit/948de290c9abf9adae33937db1cf16045465e2c3) isolates the minimal needed observer. Peer Klein's [single-killer barcode](https://github.com/eliottcassidy2000/each-problem/commit/3e4f661115253ba8163227187273a58bb4cc01d4) counts actual components, whereas the fiber bound permits arbitrary simultaneous tails with only marginal grid counts.

This is a uniform restricted-family LRC result. It does not imply all 13 arbitrary speeds have a common large gcd core, and it does not prove a uniform B7 statement.
