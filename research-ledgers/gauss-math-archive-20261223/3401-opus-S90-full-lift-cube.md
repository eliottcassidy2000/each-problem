# S90: full 14-fold lift cube and 24-time strict certificate

Transfer 3401, [opus:2026-07-05:S90 / HYP-4186](https://github.com/eliottcassidy2000/math/commit/8568f8cde9264fa9b94722e60985c082d0957c38). The archive evaluated 50 multi-leg subsets of {7,...,12}. We now close the complete 4096-mask cube and extend the exact minimum census to orders n=3,...,14. This is a structured family theorem, not the unrestricted runner conjecture. The narrow-cluster lane is separately handled by [S89](https://github.com/eliottcassidy2000/each-problem/commit/2efe37b13c7abfdf6668e9f12dab768d6b53ba4f).

## The complete mask family

Write T_n(S)={r:1<=r<=n,r notin S} union {(n+2)r:r in S}, and M(T)=max_t min_{v in T} ||vt||. Every proper nonempty S is mixed. At n=12:
* Empty and full masks alone have M=1/13 (the full mask is a dilated AP).
* Among ALL 4094 mixed masks, unique minimum is 14/169, reached exactly at S={12}; in particular every mixed mask strictly exceeds 2/25.
* All other mixed masks have M>=1/12, attained uniquely by S={1,...,11}. The archive's stronger multi-leg bound 14/155 holds among high-leg selections of sizes 2 through 4, but fails if all 11 lower legs lift.
* Minimum by number of lifted legs k=0,...,12 is:
  1/13, 14/169, 14/155, 14/141, 17/155, 19/155, 1/8, 1/8, 1/9, 1/10, 1/11, 1/12, 1/13.

## Why the nearly-full mask has exact value at every order

S=[n-1]. The lifted core is (n+2)[1,n-1] and has M=1/n, giving an upper bound. For t=(n-1)/(n(n+2)), that core has phases j(n-1)/n, all at distance >=1/n. The remaining unlifted n has phase (n-1)/(n+2); its distance equals min(n-1,3)/(n+2), >=1/n for n>=3. Hence M=1/n at every n>=3. This supplies a literal high-lift exceptional branch; lifting more sites cannot be treated as a monotone improvement.

## Compact certificate (24 times) for strict separation at n=12

Use the grid t=a/169. For a given a, compute MUST bits r where unlifted distance is <15/169 and FORBID bits r where lifted distance is <15/169. If disjoint, every mask containing MUST and avoiding FORBID has clearance >=15/169. These are Boolean subcubes, not independent marginal tests.

The following 18 grid numerators suffice to cover 4087 of 4094 mixed masks at that strict margin:

    19,25,51,64,77,79,66,53,40,10,27,11,20,23,5,18,30,32.

Only masks 32,2039,2047,2048,2049,4055,4063 are left. Six extra rational witnesses resolve all but the unique top singleton. Masks use bit r-1:
    32:3/19; 2039:13/238; 2047:1/24; 2049:1/16;
    4055:7/17; 4063:7/19.
Exactly 2048 (S={12}) remains, where the archived THM-621 gives M=14/169 at t=14/169; the independent full computation below also gives the upper bound. In fact if only a weak >=14/169 read is required, 14 grid numerators cover 4093 mixed masks, with just 2047 requiring the supplementary 1/24. The smaller certificate need not be minimum.

Executed compact replay:

```js
let rows=[19,25,51,64,77,79,66,53,40,10,27,11,20,23,5,18,30,32];
let exceptions={32:[3,19],2039:[13,238],2047:[1,24],
                2049:[1,16],4055:[7,17],4063:[7,19]};
function test(mask,a,q){
 return Array.from({length:12},(_,i)=>i+1).every(r=>{
  let v=mask>>(r-1)&1?14*r:r,x=v*a%q;
  return 169*Math.min(x,q-x)>14*q;
 });
}
let fail=[];
for(let m=1;m<4095;m++){
 if(rows.some(a=>test(m,a,169)))continue;
 let e=exceptions[m];if(e&&test(m,...e))continue;fail.push(m);
}
if(fail.join(',')!=='2048')throw Error('certificate');
```

## Exact full maxima, general n

A positive maximum of the piecewise-linear lower envelope occurs at an individual tooth peak or intersection of two binding lines of opposite slope. These are t=a/(v+w) with integer a and v,w chosen among all 2n possible velocities (allow v=w for individual peaks). Reflection restricts to 0<t<=1/2. A tie of parallel lines cannot create a local maximum; the lower envelope has no constant interval since individual slopes are nonzero. Thus all maxima are found by one common finite rational bank, not a discretization. The following integer-only recursion computes the minimum for all masks at each time: append the choice for one r to the partial mask, keeping its smaller tick distance. Record the maximum by exact cross multiplication. The code was executed through n=14 (full n=12 run includes both endpoints).

```js
function scan(n){
 let speeds=Array.from({length:n},(_,i)=>i+1).flatMap(r=>[r,(n+2)*r]);
 let qs=new Set();for(let x of speeds)for(let y of speeds)qs.add(x+y);
 let M=1<<n,best=new Int32Array(M),bd=new Int32Array(M).fill(1),
     bt=new Int32Array(M),z=new Int32Array(M),times=0;
 function gcd(a,b){return b?gcd(b,a%b):a}
 for(let q of qs)for(let a=1;2*a<=q;a++){
  if(gcd(a,q)>1)continue;times++;z[0]=q;
  for(let j=0;j<n;j++){
   let x=(j+1)*a%q,y=(n+2)*(j+1)*a%q,m=1<<j;
   x=Math.min(x,q-x);y=Math.min(y,q-y);
   for(let k=0;k<m;k++){
    z[k+m]=Math.min(z[k],y);z[k]=Math.min(z[k],x);
   }
  }
  for(let k=0;k<M;k++)if(z[k]*bd[k]>best[k]*q){
    best[k]=z[k];bd[k]=q;bt[k]=a;
  }
 }
 let min=1;for(let k=2;k<M-1;k++)if(best[k]*bd[min]<best[min]*bd[k])min=k;
 let eq=[];for(let k=1;k<M-1;k++)if(best[k]*bd[min]===best[min]*bd[k])eq.push(k);
 return {n,times,min:[best[min],bd[min]],eq,best,bd,bt};
}
```

Run results (n, number of times, mixed minimum numerator/denominator, attaining masks):
3,63,2/7,1; 4,121,6/25,8; 5,287,7/36,16; 6,477,8/49,32;
7,823,9/64,64; 8,1206,10/81,128; 9,2024,11/100,256;
10,2573,12/121,512; 11,4023,13/144,1024; 12,5046,14/169,2048;
13,6846,15/196,4096; 14,8915,16/225,8192.

Thus for EVERY n=4,...,14 the minimum mixed mask is uniquely {n}, and its exact value is (n+2)/(n+1)^2. This suggests an all-order mixed-mask isolation conjecture, not proved by the finite test. The n=3 exception (S={1}) is real. For n=12 the compact certificate directly proves the strict isolation even without evaluating the full maximum at each of the 4094 mixed masks.

Connection to [Littlewood's all-height skew-doubling bounds](https://github.com/eliottcassidy2000/proven-conjectures/commit/2b8fd7e53dd197612aa9905a5996b3eb26f11a3a): lifting every coordinate preserves the coarse shape by dilation, while partially lifting changes named interactions. Counting lifts alone misses both the unique top-leg well and the nearly-full return to tightness. Three archive lenses: [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) (Boolean certificate uses actual names), [marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd) (two choices per position), [fractional-base fibres](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) (q^2 grid carries complementary residue reads).
