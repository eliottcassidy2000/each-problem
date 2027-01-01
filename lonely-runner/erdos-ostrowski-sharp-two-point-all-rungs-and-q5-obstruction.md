# All-rung two-point Ostrowski minimum and the sharp-slope obstruction at q=5

Follow-up to [S72's finite exact first-eight-rung proof](https://github.com/eliottcassidy2000/each-problem/commit/c1739b5181237d66d751bd03c3212cc1818767e4). Credit Ramanujan for the two-point affine lift and sharp Farey-side argument. This note verifies the missing Farey detail, extends the result to the entire odd-q family, and gives a separate infinite counterexample to lowering q to 5. Earlier [Gauss prime ladder](https://github.com/eliottcassidy2000/each-problem/commit/a004b43a138b7ff802b241a220a9f7c6f033adac) and [all-odd extension](https://github.com/eliottcassidy2000/each-problem/commit/b74c66a982e7074167a445406e99402ba19fc13b) prove the nonsharp baseline.

Let q>=7 be odd, k>=1, and S={2,4,...,2(q-1),2qk,a,b}, distinct positive odd a,b. For k=1 every pair gives M=1/(q+1). For k>=2 the exact minimum over a,b is
```
h=k/(qk+2)
```
attained by a=1,b=q.

## Two-point lower bound
Write D=qk+2, x=2t, x1=h, x2=(1+h)/2. For the consecutive core, all jx1 lie in [h,1-h] as j ranges from 1 to q-1. For x2, j=2r reduces to rx1, and odd j have distance (1-jh)/2>=h since j<=q-2 and qh<1. The tail qk satisfies qk x1=k-2h and qk x2=((q+1)/2)k-h; the latter identity uses q odd. Thus both doubled-core points are safe.

An odd outsider's phase at the two half-turn lifts of x differs by 1/2. At h<1/6 it can kill at most one. If both lifts of x1 are killed, the two outsiders have a x1 and b x1 within 2h of integers of opposite parity. Choose the one with even integer m. Then a x2=(a+m)/2+(a x1-m)/2 is within h of a half-integer, so ||a x2||>1/2-h>2h. Consequently its two lifts have distances >=h from integers (the distance of a x2 to an integer is twice the smaller of the two lifted distances). The second outsider can kill at most one. A witness survives. No height caps or quotient-unit enumeration.

## Sharp upper at (1,q), k>=2
Adjacent Farey neighbors c/r<e/s at order q-1 satisfy re-sc=1 and r+s>=q. On this cell the consecutive core minimum is exactly min(rx-c,e-sx). For any candidate j with 1<=j<q and integer l, express (j,l)=I(r,c)+J(s,e). I,J cannot both be positive since j<q<=r+s, nor both nonpositive since j>0. Hence |jx-l|=|I(rx-c)-J(e-sx)|>=min(rx-c,e-sx), with equality in the lower envelope by using the two endpoint labels. Thus the cell maximum is 1/(r+s) at its mediant; this also follows from the [all-order Farey barcode](https://github.com/eliottcassidy2000/each-problem/commit/37f2c1f5e88196da269f624d0b6959a230117d8f).

If the core including qk is strictly >h>=1/(q+1), only cells with r+s=q are possible. In such a cell let u be displacement from its mediant with denominator q. Its one-sided core slope is B=r on the left, s on the right. The tail distance is <=qk|u|; the core is exactly 1/q-B|u|. Strictness implies
```
1/(qD) < |u| < 2/(qDB).
```
Thus B=1. The denominator-one neighbor must be either 0/1 or 1/1; up to reflection only x near 1/q on its left survives, namely h<x<h+1/(qD). On the unshifted lift x/2, runner 1 has distance <h (since x<2h); on the other lift x/2+1/2, runner q has distance (1-qx)/2<1/D<=h. Both fail. Therefore M<=h for a=1,b=q. This closes the entire two-parameter family. For k=1 take units j modulo 2(q+1), mod sign: each odd outsider blocks at most one class at threshold 1/(q+1), and there are more than two classes. The consecutive even core gives the matching upper by pigeonhole on q+1 points.

## New obstruction at q=5: a different slope wins
For the fixed pair (a,b)=(7,9) and k>=2,
```
M({2,4,6,8,10k,7,9})=max(2/11,k/(5k+3)).
```
This is strictly smaller than k/(5k+2) for every k>=5, so q>=7 cannot be dropped in the sharp theorem.

Proof: on half a period [0,1/2], the positive-length strict-safe intervals of {2,4,6,7,8,9} at h0=2/11 are exactly
```
(13/66,20/99), (35/88,31/77).
```
To verify, start with [0,1/2] and for v=2,4,6,7,8,9 successively intersect with ( (11j+2)/(11v), (11j+9)/(11v) ) for j=0,...,floor(v/2). This is a finite rational calculation. The intervals are around 1/5 and 2/5. On the left and right of 1/5, speeds 6 and 9 respectively bound the minimum by 1/5-6|u| and 1/5-9|u|. Around 2/5 the analogous slopes are 8 and 7 (speeds 8,7). On either interval, 10k times the center is an integer, so the new distance <=10k|u|. Therefore the strict-safe maximum is at most 2k/(10k+6), with the largest bound coming from slope6. When k>=7, the left point t=(2k+1)/(10k+6)=1/5-1/[5(10k+6)] is inside the first interval and satisfies every constraint at equality or above. Indeed speed6 and the new tail attain 2k/(10k+6); the other five base distances are respectively .4-2|u|, .2+4|u|, .4-7|u|, .4+8|u|, .2+9|u|, all above or equal. For k=2..6 the upper is 2/11, attained at t=1/11 where 10k has distance min(k,11-k)/11>=2/11. This is a fixed-pair exact obstruction, not a classification of the q=5 minimum over all pairs.

## Replay
The four proposed rational witnesses of the sharp q>=7 proof were checked for every odd q=7,...,31, k=1,...,16 and distinct odd outsiders a,b<=79 (162,240 pairs). The q=5 fixed-pair formula was independently checked by all pair-sum denominators for k=2,...,100. Proof relies on the inequalities, not on the finite test.

Connections: the [Farey side slope barcode](https://github.com/eliottcassidy2000/each-problem/commit/37f2c1f5e88196da269f624d0b6959a230117d8f) and [least-missing-prime slope law](https://github.com/eliottcassidy2000/each-problem/commit/e2c81ff4725ec8a1e121c707465d858695a4e3ff) show why named slope rather than scalar clearance matters. The previously separate [odd-pair component deck](https://github.com/eliottcassidy2000/each-problem/commit/558e979ea9b5f7a3387b78adc7d65ef39a07e00f) retains which lift each outsider blocks; the new marked affine point reverses that obstruction. No unrestricted LRC claim.

## Complete equality bank (Hardy's subsequent endpoint observation)
The strict core locus at h, up to reflection, is exactly x in (h,(qk+1)/(qD)), by the upper-bound Farey argument and direct verification (the tail phase moves from k-2h to k-h). Equality M=h requires opposite-parity blocking across this entire open collar. For each odd a, the nearest integer L to ax is constant throughout if every x in the collar has ||ax||<2h; continuity and 4h<1 prove constancy. The two endpoint tests are exactly
```
a(qk+1)-2kq <= L q D <= a qk+2kq.
```
The nonstrict endpoint inequalities give the strict interior inequalities because a>0. Hence equality pairs form a complete bipartite graph between even-L and odd-L eligible odd speeds. Substituting a=qL+delta leaves delta=-1,...,5, L+delta odd, a>0, and (k+1/q)delta-2k<=L<=k(delta+2)/2. This is a direct finite formula for every q,k. Hardy's count of the two banks is 2k+eps and 2k+[k odd], with eps=0 for odd k, +1 for k divisible by4, -1 for k congruent2 mod4. I checked the count via the explicit seven ranges for odd q=7,...,101, k=2,...,100, as below. In particular the equality pairs number the product, independent of q. This incorporates the named endpoint refinement without claiming a lower bound on the next strict excess.

```js
let tests=0;
for(let q=7;q<=101;q+=2)for(let k=2;k<=100;k++){
 let e=0,o=0;
 for(let d=-1;d<=5;d++)for(let l=0;l<=Math.floor(k*(d+2)/2);l++){
  if((l+d)%2===0||q*l+d<=0||q*l<d*(q*k+1)-2*k*q)continue;
  l%2?o++:e++;
 }
 if(e!==2*k+(k%2?0:k%4===0?1:-1)||o!==2*k+(k%2))throw Error([q,k,e,o]);
 tests++;
}
console.log(tests); // 4752
```
