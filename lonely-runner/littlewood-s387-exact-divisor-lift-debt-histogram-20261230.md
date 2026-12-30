# Exact first debt layer and complete endpoint lift histogram

[S387](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59691-L59702) compared dyadic towers and mixed denominator ladders, and asked why the first exposed layer on n=18 is precisely the largest divisor 9. This follows from a literal denominator multiplication theorem, not a formal Cayley-Dickson analogy.

Let n>=6, d a proper nonunit divisor of n, q in [1,n-1], and let the speeds be {1} union {dj:1<=j<n,j!=q}. Let E_q be the inner set of *distinct unprotected endpoints* for speeds {1,...,n-1} excluding q at threshold 1/n. These are exactly the positive-chamber ends and singleton witnesses described in [S383](https://github.com/eliottcassidy2000/each-problem/commit/79c1f5bc40cec776acdc6907a82d1c266bb77afc), deduplicated. Every x in E_q is reduced as a/(ne), where gcd(a,ne)=1 (some inner runner is exactly at height 1/n).

All inner endpoint lifts have the form

    t=(k ne+a)/(dne), k=0,...,d-1.

Because d divides n, the numerator is coprime to *both* ne and d, so there is no denominator cancellation, independently of k. The outer runner merely filters t in [1/n,1-1/n]. Thus every retained lift has reduced denominator dne and debt layer d e, exactly.

The number of lifts of a fixed x is

    d-2 + 1[x>=d/n] + 1[x<=1-d/n].

Indeed the complete interior copies k=1,...,d-2 always fit; the first and last copies are clipped by these two exact inequalities. Therefore the endpoint multiplicity histogram is obtained by multiplying each inner layer by d and weighting it by this named multiplicity, not by a single average scaling.

The outer runner can itself supply two additional safe endpoints t=1/n,(n-1)/n only if d=2 and q=n/2. At t=1/n the phase is d/n=1/s with s=n/d. If d>=3 then both s and 2s are inner speeds in range, one remains after a single omission, and hence the outer endpoint is covered. For d=2 the only possible multiple in range is s=n/2, which must be the omitted q. In that case all remaining inner phases have distance >=2/n>1/n, so both outer endpoints are indeed unprotected, in layer 1, and distinct from the inner endpoint lifts.

## Sharp first layer

Except for the just-described d=2, q=n/2 case, the first nonempty debt layer is exactly d. All lifted layers are positive multiples of d. The inner layer e=1 consists precisely of the phi(n) reduced unit fractions a/n, each is safe and has at least one retained owner (the two original opposite owners cannot both be omitted), and each has at least one retained lift. At d=n/2, the first and last copy predicates overlap only at x=1/2, which is not safe because among speeds 2 and 4 at least one is retained. Thus every inner endpoint has exactly d-1 copies. In this largest-divisor branch for even n, the exact first-layer multiplicity is (d-1)phi(n), and the whole histogram is a dilation of the inner histogram with uniform weight d-1.

This explains the n=16,18,24 archived ladders:
- n=16,d=8,q=14: 8:56; 24,40,72,88,104,120 each 14.
- n=18,d=9,q=8: 9:48; 27,99,117,153 each 16; 144:64.
- n=24,d=12,q=10: 12:88; 36,48,204,228,276 each 22; 240:66.

The first-layer debt is a literal arithmetic witness surviving every one-divisor ladder, not a proof that all general speed banks preserve such a layer.

## Exact direct endpoint replay

631 comparisons of the *entire reduced-fraction endpoint sets* through n=26, every proper nonunit divisor and every omission. The independent literal endpoint algorithm is as follows.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mod(a,b){return (a%b+b)%b}
function ends(V,n){
  let S=new Map();for(let v of V)for(let j=0;j<v;j++)for(let s of [-1,1]){
    let a=mod(n*j+s,n*v),b=n*v,g=gcd(a,b);a/=g;b/=g;S.set(a+"/"+b,[a,b])
  }
  return [...S.values()].filter(([a,b])=>V.every(v=>{let z=mod(v*a,b);return n*Math.min(z,b-z)>=b}))
}
function hist(pts,n){
  let H={};for(let [a,b] of pts){let e=b/gcd(b,n);H[e]=(H[e]||0)+1}return H
}
let checks=0;
for(let n=6;n<=26;n++)for(let d=2;d<n;d++)if(n%d===0)for(let q=1;q<n;q++){
  let A=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==q),P=new Map();
  for(let [a,b] of ends(A,n))for(let k=0;k<d;k++){
    let u=k*b+a,v=d*b;
    if(n*u>=v&&n*u<=(n-1)*v){let g=gcd(u,v);P.set(u/g+"/"+v/g,[u/g,v/g])}
  }
  if(d===2&&q===n/2){P.set("1/"+n,[1,n]);P.set((n-1)+"/"+n,[n-1,n])}
  let Q=ends([1,...A.map(x=>d*x)],n);
  if(P.size!==Q.length||Q.some(([a,b])=>!P.has(a+"/"+b)))throw Error([n,d,q,P.size,Q.length]);
  checks++
}
let rows=[16,18,24].map(n=>{let d=n/2,q={16:14,18:8,24:10}[n];
  return [n,hist(ends([1,...Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==q).map(x=>d*x)],n),n)]
});
console.log({checks,rows})
```

All arithmetic is exact within safe integer bounds in this finite replay. No reliance on sampled gap widths.
