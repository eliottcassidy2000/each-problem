# S244: two-index anchor mass and exact finite-bank tariff

Archive [S244](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S244.md), [THM-5115](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5115-synchronized-endpoint-gap-pairs-and-exact-repair-rigidity.md). Chronological pass 144, 2026-12-24 UTC.

**Provenance correction for pass 143:** the single-index scalar image obstruction and O identity were already in S199 and [THM-5114](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5114-universal-even-gaps-and-constant-error-anchors-do-not-force-odd-coverage.md), with c=0.431166447... bound on all-integer upper density. Our S243 digital-net representation law improves that bound to log(3/2)=0.405465..., not a first discovery of sparsity. Cauchy's independent [S317 general terminal anchor mass](https://github.com/eliottcassidy2000/each-problem/commit/8f1474e8c8815a4a40633628fa8e1fe52c3096cc) extends the same one-index method.

## Exact representation mass

Let g(N) be the canonical O/Z count, including g(1)=1. The pure-count synchronized physical compiler has lower and upper endpoints

    L(M,N)=(18M+3g(M)-4)g(N)+(44M+6g(M)-10)N,
    L(M,N)+2N,

M,N positive integers. Write A_N=18g(N)+44N, B_N=3g(N)+6N, C_N=4g(N)+10N. Thus L=A_N M+B_N g(M)-C_N.

For fixed N the number of representations on either endpoint up to X is

    X f_N + O(sqrt(X/N)+1),   f_N=log(1+B_N/A_N)/B_N,

uniformly for N<=X/40. The proof is exactly the [pass 143 dyadic net](https://github.com/eliottcassidy2000/each-problem/commit/71f361a776034e9b232b6b07f224c73027e0178a) with the rescaled positive coefficients A_N/N in [44,62], B_N/N in [6,9]. Replace g(M) by (M-1) times the complemented reverse fraction with O(log M) error. The coefficient ranges ensure uniform constants on all boxes. Either shift C_N/N or (C_N-2N)/N is bounded absolutely, contributing at most O(1) to the continuous area term. The necessary archived product bound MN<=(X-17)/40 implies no omitted N beyond X/40.

Put

    F(w)=log(1+(6+3w)/(44+18w))/(6+3w),
    I=integral_0^1 F(w) dw
      =integral_[0,1]^2 1/(44+18w+(6+3w)v) dv dw
      =0.017823466249... (numerically).

The same dyadic net shows for any Y>=2,

    sum_{N<=Y} F(g(N)/N)=Y I+O(sqrt(Y)).

To see this on each full or partial dyadic rung, the disjoint leading/trailing bit grid is exactly uniform. A Lipschitz function of the trailing coordinate has cell error O(2^-h); the partial rung boundary intersects O(2^h) cells. Replacing the trailing fraction by g(N)/N costs only O(log Y) summed on each rung, absorbed by O(sqrt(Y)). Sum geometric errors. Summation by parts gives sum_{N<=Y} F(g(N)/N)/N=I log Y+O(1).

Since f_N=F(g(N)/N)/N and sum_{N<=X/40}(sqrt(X/N)+1)=O(X), for **each** of the two endpoints,

    #{(M,N): endpoint<=X}=I X log X+O(X).

This removes any leading log-periodic phase and prices the two-index representation inventory. It does not count distinct attainable scalars. The unbounded bank exceeds a linear representation budget, in contrast to the single-index family.

## Finite bank: sharp threshold of the mass test

For fixed K the union of both endpoints with N<=K has upper density among odd integers bounded by

    T(K)=4 sum_{N=1}^K f_N.

Count both endpoint representation inventories, then divide by X/2; no disjointness is assumed. This improves the archived K=32768 omitted fraction 3/94 to at least 1-T(32768)>0.2367583431. Moreover

    T(524288)<0.9609061910,
    T(907225)<0.9999999360,
    T(907226)>1.0000000166.

Thus the first K for which this *particular mass bound* no longer proves a positive omission fraction is exactly 907226. The true occupancy may be much lower; the threshold is not an occupancy threshold.

The inequalities are exact rational certificates, not floating point estimates. Let t=B_N/(2A_N+B_N). Since 0<=g(N)/N<=1, t<1/14. Expand log(1+B_N/A_N)=2 sum_{j>=0} t^(2j+1)/(2j+1). Truncate after j=4 and floor each term of f_N at precision 10^-20. The sum of roundoff errors in T(K) is <=20K/10^20. The omitted series in T(K) is <=8*14^-11/(11*(1-14^-2))*sum_{N<=K} 1/B_N; using B_N>=6N and harmonic sum <=1+log K<15 for K<=907226 makes it <10^-11. Combined error <10^-10, enough for the asserted strict inequalities.

## Runnable integer certificate and finite mass

```js
const g=n=>{
 if(n===1)return 1;let d=1,e=0,u=2;
 for(const b of (n-1).toString(2).slice(1)){
   if(b==="0"){d+=u-e;e=1;u=2*u-1}else{u*=2;e=0}
 }return d;
};
const Q=10n**20n;let total=0n;
for(let n=1;n<=907226;n++){
 let d=g(n),A=BigInt(18*d+44*n),B=BigInt(3*d+6*n),C=2n*A+B;
 let num=B,den=C;
 for(let j=0;j<5;j++){
  total+=2n*Q*num/(BigInt(2*j+1)*den*B);
  num*=B*B;den*=C*C;
 }
 if([32768,524288,907225,907226].includes(n))
   console.log(n,(4n*total).toString()); // integer lower numerator
}
```

Exact numerators over 10^20: 76324165688820088424, 96090619090641805896, 99999993581347210568, 100000001664706635340. 907,226 positive terms certified. Direct enumeration up to X with MN<=X/40 gives:

| X | L reps | R reps | union distinct |
|---:|---:|---:|---:|
| 10000 | 953 | 942 | 1539 |
| 100000 | 13632 | 13503 | 20489 |
| 1000000 | 177302 | 175989 | 249825 |
| 10000000 | 2183271 | 2170237 | 2871893 |

```js
for(const X of [10000,100000,1000000,10000000]){
 let K=Math.floor(X/40),G=Array.from({length:K+1},(_,i)=>i?g(i):0);
 let l=0,r=0,distinct=new Set();
 for(let n=1;n<=K;n++)for(let m=1;m*n<=K;m++){
  let a=(18*m+3*G[m]-4)*G[n]+(44*m+6*G[m]-10)*n;
  if(a<=X){l++;distinct.add(a)}
  if(a+2*n<=X){r++;distinct.add(a+2*n)}
 }
 console.log(X,l,r,distinct.size);
}
```

## Structural roots

S244 pure-count paired root sidecars make the two-index decomposition physical, rather than a scalar approximation. S243 overlap and dyadic net establish the universal marginal. S231 [hyperbola representation law and dyadic phase cancellation](https://github.com/eliottcassidy2000/each-problem/commit/1089fe3a641aa1ccbe9ad48709573f5b6974f6dc) gives the contrasting two-clock product geometry. Cauchy's S317 generalized one-index terminal anchor price is the exact local analogue; no correspondence between all terminal banks and the synchronized two-index bank follows.

The bounded-bank obstacle is now substantially stronger, but the unbounded anchor family has enough raw mass. Its prime/7p occupancy, number of distinct outputs, and any unrestricted Chan–Pak conclusion remain open.
