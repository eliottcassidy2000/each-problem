# S87 — the three Pascal strands have an exact joint carry law

Source: [S87 three-strand Pascal](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c). Put m=k+1; the archive sequence consists of A=C(2m−1,m−1), B=C(2m,m−1), C=C(2m,m). Thus C=2A and B=C m/(m+1); the latter identity reveals the carry boundary hidden by the ratio 2.

For odd prime p=2h+1 and m=1,...,p^r, let D=(h+1)^(r−1). The exact counts by nonzero-mod-p mask (A,B,C) are:
- all three: hD;
- A,C only: D;
- B only: D;
- none: p^r−(h+2)D.
All other masks are impossible. In particular each strand is nonzero exactly (h+1)^r times, but their joint support differs.

Proof: Kummer/Legendre via digit sums shows v_p(C) is the count of carries in doubling m. At odd p, A shares this valuation. C is nonzero iff every digit of m is <=h; m=p^r replaces m=0 with same valuation. In this good set B is nonzero iff the units digit is nonzero: m+1 is a unit and B gains v_p(m). This gives hD intersection and D C-only. Outside C-good, B can be nonzero only if m ends in t>=1 digits p−1. Doubling incurs t carries there. To have exactly t carries, the next digit is <=h−1 and all later digits <=h. For t<r count h(h+1)^(r−t−1); t=r gives m=p^r−1. Their sum D. Everything follows.

At p=2, C is always even, A is odd iff m a power of two, and B is odd iff m=2^j−1. Proof A uses v2(C)=popcount(m), B uses Lucas on k=m−1 plus k+2 (no overlapping 1 digits); k even and k/2&(k/2+1)=0. The exact masks on m=1..2^r: A only r, B only r−1, A and B 1, neither 2^r−2r. Thus the archived apparent parity period is actually sparse dyadic support.

Full valuation law for C, when p odd, is the two-state digit transfer [h+1,h*z;h,(h+1)*z], starting carry 0 and summing both end states. Its generating polynomial counts m=0..p^r−1 by valuation; m=p^r replaces zero without change. The stationary carry chain has correlation p^{-j}, hence mean carry sum r/2−(1−p^{-r})/(2(p−1)), variance r(p+1)/(4(p−1))+O(1). This separates exact support, valuation profile, and joint support as in the peer radix 4/3 multiplicity calculation.

Exact 472,688 records using Legendre valuations, p=2,3,5,7,11,13,17 and p^r<=100000.
```js
function vfact(n,p){let s=0;while(n){n=Math.floor(n/p);s+=n}return s}function vbin(n,k,p){return vfact(n,p)-vfact(k,p)-vfact(n-k,p)}function scanPascal(){let out=[],checks=0;for(let p of [2,3,5,7,11,13,17])for(let r=1;p**r<=100000;r++){let N=p**r,C={};for(let m=1;m<=N;m++){let a=vbin(2*m-1,m-1,p),b=vbin(2*m,m-1,p),c=vbin(2*m,m,p);let z=(a===0?1:0)+(b===0?2:0)+(c===0?4:0);C[z]=(C[z]||0)+1;checks++}if(p===2){if(C[1]!==r||(C[2]||0)!==r-1||(C[0]||0)!==N-2*r||C[3]!==1||C[4]||C[5]||C[6]||C[7])throw Error(JSON.stringify({p,r,C}))}else{let h=(p-1)/2,D=(h+1)**(r-1);if(C[7]!==h*D||C[5]!==D||C[2]!==D||(C[0]||0)!==N-(h+2)*D)throw Error(JSON.stringify({p,r,C}))}out.push({p,r,C})}return{checks,out}}
console.log(scanPascal());
```
