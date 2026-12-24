# Pass 265 — Exact all-denominator B5 sign on the canonical thirteen-speed family

Source [Death-star S49 / THM-964](https://github.com/eliottcassidy2000/math/commit/5451db802649ef674ce9c56ab99c27b344bb9fbf) closes the pair branches but numerically finds negative limiting B5. [Pass 264](https://github.com/eliottcassidy2000/each-problem/commit/e97347e299768d9d5fd6c5332b08c5015d39fff6) closes the higher-depth tail. Together they give an exact, not asymptotic, cutoff.

## Live mass is an exact equality packing

For speeds 1,...,h-1 and threshold 1/h, phase x is live iff all h points 0,x,...,(h-1)x of the unit circle are pairwise at distance >=1/h. Every circular gap is >=1/h and their sum is one, so all gaps equal 1/h. Thus x=a/h with gcd(a,h)=1 (converse immediate). On p=1,...,q-1 the exact live count for h=14 is L=6*1[14|q]. On primitive grids it equals 6 only at q=14, zero otherwise. This also explains the failure of a strict positive-measure witness for the exactly tight configuration.

## High-depth debt is elementary on every grid

For bad depth c, B5 contribution sum_{j=0}^5 (-1)^j binom(c,j) equals 1 at c=0, is zero for 1<=c<=5, and equals -binom(c-1,5) for c>=6. Express the debt by layer cake as sum_{k=6}^{13} binom(k-2,4) T_k(q), where T_k counts phases with c>=k (Pascal's identity).

By the three-center theorem, T_k for 7<=k<=13 is 2 floor((q-1)/(14k)). At k=6 there is additionally the d=2 chamber at 1/2, strict 83q<168p<85q. Hence
```
D(q)=2 sum_{k=6}^{13} binom(k-2,4) floor((q-1)/(14k))
     + floor((85q-1)/168) - floor(83q/168).
B5(q)=6*1[14|q]-D(q).
```
The exact limiting coefficient is -4905749/504504 = -9.723905063..., rather than merely the numerical observation near -9.6. This also gives a bounded periodic residual: take any common period P of 168, 14 and all 14k, then B5(q+P)-B5(q)= -P*4905749/504504 exactly.

## Sharp sign classification

For odd q<=83 all tail counts are zero (the first zero-center integer requires q>84; the nearest half-grid integer also requires q>84). For odd q>=85 a tail is present and L=0, so B5<0. For even q with 14 not dividing q the midpoint is always in the depth-six chamber, giving negative B5. At q=14,28,...,84: D=1 and L=6, so B5=5. At q=98: D=3 and B5=3. At q>=112 divisible by 14, the zero-center contributions for k=6 and k=7 alone are at least 2(1+5)=12, hence B5<0. Consequently the only positive moduli are the seven multiples 14 through 98, and the only zero moduli are the odd q in [3,83] (q=1 if the empty grid is included).

This is a sharp failure ledger, not a full runner proof. In particular any Method-of-Moments strategy that requires positive B5 cannot even detect the exact equality witness at infinitely many multiples of 14; no smaller approximation error can fix this.

## Replay
Direct grid scans q=2..3000, comparing both L and B5 to the exact formulas, gave 2999/2999 matches, using integer modular comparisons 14*min(v*p mod q, q-v*p mod q)<q. Code:
```js
function C(n,k){if(n<k)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x}
for(let q=2;q<=3000;q++){
 let B=0,L=0;
 for(let p=1;p<q;p++){
  let c=0;for(let v=1;v<=13;v++)c+=14*Math.min(v*p%q,q-v*p%q)<q;
  L+=!c;for(let j=0;j<=5;j++)B+=(-1)**j*C(c,j)
 }
 let D=Math.floor((85*q-1)/168)-Math.floor(83*q/168);
 for(let k=6;k<=13;k++)D+=2*C(k-2,4)*Math.floor((q-1)/(14*k));
 if(L!==(q%14===0?6:0)||B!==L-D)throw Error(q)
}
```
The separation of the exact live point from the overwhelmingly negative depth debit mirrors marked-vs-unmarked transfer: a single genuine phase certificate can live in a scalar statistic whose global expectation is negative.
