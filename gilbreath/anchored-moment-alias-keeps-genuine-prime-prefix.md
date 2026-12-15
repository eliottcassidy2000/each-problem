# Anchored moment aliases can keep any prescribed finite genuine prime prefix

Let 2=p_0<p_1<⋯<p_s=q be any finite initial run of actual consecutive primes with s≥2, and write d=q−p_(s−1). Fix any moment cutoff m≥1, a modulus M≥1, and a wheel bound B<q. At all sufficiently large dyadic depths there are two increasing tapes retaining this *entire* prefix. Their subsequent labels are all units at every prime ≤B, and the two suffixes are jointly admissible at every prime. The tapes agree pointwise mod M in full gaps, and have the same indexed gap moments of degrees 0,…,m−1. One apex is odd and at most d; the other is odd and can be made arbitrarily large by choosing the scale. **If the genuine prefix ends in a twin pair, the first apex is exactly 1.**

For any requested prefix and wheel, simply extend the actual prefix to some q>B before applying the result. It does not imply arbitrarily late twin pairs. It is not possible to require joint admissibility of the entire anchored tape in this version: the genuine prefix 2,3,5,7 already occupies every class modulo 3. The admissibility claim is for the suffix, while the full prefix is literally prime.

## Finite cooling strip

Choose C divisible by 2M and every odd prime ≤ max(B,2m+3), with C>2^(m+s+1)d and C greater than all the prefix gaps. Append full gaps C,2C,3C,… after the genuine prefix. At row two the rightmost nonzero entry is d at coordinate s−1; all entries farther right are zero. Indeed the two row-one values across that seam ending at coordinate s are C−d and C. Model the wall at all finite times by zero padding on the right.

Coordinate s−1 remains d. Descending in the coordinates, all coordinates eventually enter [0,d] and stay there. Once the right neighbor lies in [0,d], a value above d must subtract that neighbor at each step. The neighbor is positive infinitely often: if a coordinate were eventually zero, the recurrence would force its right neighbor to be eventually zero, inductively contradicting the persistent d. The sum of the subtractions is therefore unbounded. The interval [0,d] is invariant once both entries are in it. This shows that the first apex is at most d for all sufficiently large depths. Its parity is odd because the full gap parity is the single leftmost 1 at the anchor; the even d=2 case gives 1.

## Late edit and quotient restart

As before, add C c_i to the full gaps, with ∑c_i z^i=z^(n−m)(z−1)^m. The moment match and pointwise congruences are automatic, and for n large all gaps stay positive. To model the two tapes, replace every initial prime-prefix gap by zero and divide the tail by C, applying the same c edit to the second modeled tape. The modeled baseline at row two is supported in columns 0,…,s−2 and remains supported there.

At t0=n−m−s all first s coordinates in the actual edited and modeled edited tableaux are unchanged by the edit (their input cones end before n−m). By that time the first s actual entries are ≤d. At columns ≥s the actual edited tableau exactly equals C times the modeled edited one, because their cones never use a prefix gap. Subtract the entire modeled baseline row at t0 in characteristic two, or equivalently set the first s entries of the modeled edited row to zero in the integers. The resulting integer row differs from the actual row, after scaling by C, by at most d in supremum norm. During the remaining m+s steps this amplifies by at most 2^(m+s). The corrected model has odd apex: reduced mod 2 it evolves the difference of the two modeled initial tapes, namely c, and the dyadic endpoint rule gives c_0+c_n=1. The second actual apex is thus ≥C−2^(m+s)d, and integer parity independently gives oddness.

The suffix baseline labels q+C i(i+1)/2 have at most (p+1)/2 classes for p not dividing C, or just one if p divides C. At most m additional labels change. The scale C protects smaller odd primes, and p>2m+3 leaves a common omitted class. For p≤B all suffix labels equal the unit q mod p; parity handles 2. This adds a genuine consecutive prefix to [the fixed-wheel cooling alias](https://github.com/eliottcassidy2000/each-problem/commit/3d95f916c987018b7015ffc8a21b0b8509928862) but not actual consecutiveness for the synthetic suffix.

Exact test: both tapes start with the first six primes 2,3,5,7,11,13. At n=8192, with m=2 and M=64, the apices are 1 and 6711. Every later label is a unit through 7 (also through 11 for these parameters).
```js

const n=8192,m=2,M=64,B=7,C=6720,prefix=[2,3,5,7,11,13];
const s=prefix.length-1,q=prefix.at(-1),d=q-prefix.at(-2);
const a=Array.from({length:n+1},(_,i)=>i<s?prefix[i+1]-prefix[i]:C*(i-s+1)), c=Array(n+1).fill(0);
c[n-2]=1;c[n-1]=-2;c[n]=1;
const b=a.map((x,i)=>x+C*c[i]),labels=g=>{let x=[2];for(const y of g)x.push(x.at(-1)+y);return x;};
const U=labels(a), V=labels(b);
function fold(v){v=v.slice();for(let k=v.length-1;k;k--)for(let i=0;i<k;i++)v[i]=Math.abs(v[i+1]-v[i]);return v[0];}
if(String(U.slice(0,s+1))!==String(prefix)||String(V.slice(0,s+1))!==String(prefix))throw Error("prefix");
for(let i=0;i<=n;i++)if(a[i]<=0||b[i]<=0||(a[i]-b[i])%M)throw Error("gap");
for(let j=0;j<m;j++)if(c.reduce((z,x,i)=>z+BigInt(x)*BigInt(i)**BigInt(j),0n))throw Error("moment");
for(const p of [2,3,5,7])if([...U.slice(s+1),...V.slice(s+1)].some(x=>x%p===0))throw Error("wheel");
const ans=[fold(a),fold(b)];
if(ans[0]!==1||ans[1]<C-2**(m+s)*d||ans[1]%2!==1)throw Error(JSON.stringify(ans));

```
