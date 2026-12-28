# Corpus 91 — exact prime-power valuation of the two-duration renewal count

Passage read: 46624–47185 of the owner's fixed corpus, 12,486 UTF-16 units. Mathematical extraction only. The four-vertex tournament S,E,D,I has a single reset I->S and three elementary return routes of lengths 3,3,4. The literal completed-history generating series is (1-2z³-z⁴)^(-1). Its mod-2 projection loses the parallel short routes. Here is an all-order refinement of that projection, not a claim about psychology or the single-seed Rule 30 prize.

## Theorem

Let p be prime, b=p^s with s>=1, 1<=a<b and gcd(a,p)=1. Take M positive with v_p(M)=c>=1, and define H_n=[z^n](1-M z^a-z^b)^(-1). For each n>=0, uniquely write n=bq+ar with 0<=r<b, q integral. Then H_n=0 if q<0. For q>=0,

    v_p(H_n)=cr+v_p(binomial(q+r,r)).

In fact H_n/(M^r binomial(q+r,r)) is a p-adic unit congruent to 1 mod p.

Proof. The number of shorter routes is k=r+bj with j>=0, and the longer routes number q-aj. Thus

    H_n = sum_{0<=j<=q/a} M^(r+bj) binomial(q+r+(b-a)j,r+bj).

The j=0 contribution is M^r binomial(q+r,r). For each other j the falling-factorial numerator of its binomial consists of the consecutive factors q-aj+1 through q+r+(b-a)j. These include q+1,...,q+r; cancel those factors against the leading contribution. The remaining numerator consists of integers; its valuation is nonnegative. The remaining scalar multiplier has valuation at least

    cbj - v_p((r+bj)!/r!)
    = cbj - [bj-s_p(j)]/(p-1) > 0

by Legendre's identity, since s_p(r+bj)=s_p(r)+s_p(j). There is no possible leading cancellation. This also proves the stronger unit congruence. Negative q gives no legal solution for k,d, since every larger j lowers the longer count.

For the actual 3,3,4 history, p=2,b=4,a=3,M=2. At n=4q+3r, 0<=r<=3, the exact four rows are

    r=0: 0
    r=1: 1+v2(q+1)
    r=2: 1+v2((q+1)(q+2))
    r=3: 2+v2((q+1)(q+2)(q+3)).

These are valuations, not counts. Thus the mod-2 collapse is exact, but arbitrarily deep extra powers of two occur on named residue rays in each nonzero row. The finite exclusions n=1,2,5 come from q<0. Every admissible count has its valuation determined entirely by the shortest-route count stratum, although many other histories can contribute.

## Exact rare-fiber tail

For r>0 put c_i=v_p(i binomial(r,i)) for 1<=i<=r. For each e>=s, the condition v_p(binomial(q+r,r))>=e is precisely the disjoint union

    q = -i mod p^(e+c_i), 1<=i<=r.

If no member of q+1,...,q+r is divisible by p^s, Kummer's carry law gives at most s-1 carries (no carry into the p^s digit). Otherwise exactly one member q+i is divisible by p^s. The valuation of every remaining factor equals v_p(j-i) for j≠i, since |j-i|<p^s; dividing by r! yields v_p(q+i)-c_i. Since c_i>=0, e>=s makes the displayed classes sufficient and necessary. The classes are disjoint already mod p^s. Thus the natural density of those high-valuation q is exactly p^(-e) sum_i p^(-c_i). The temporal read admits an exact finite bank of rare p-adic phase balls.

## Exact entropy completion

The positive real rho satisfying M rho^a+rho^b=1 is unique, and coprimality of a,b makes it the unique smallest-modulus pole of the generating series: triangle equality at modulus rho requires both phases to be 1, hence their common phase is 1. The root is simple, so H_n ~ rho^(-n)/(a M rho^a + b rho^b). A stochastic i.i.d. return distribution on M+1 marked routes has entropy per unit time h=entropy(P)/E length. Relative entropy against P*(i)=rho^(length_i) gives h <= -log rho with equality only at P*. The two equal-duration contacts are separate labels; collapsing them reduces the accessible entropy by P(short)log M per cycle. These formulas apply to a renewal language, not to a proposed realization of arbitrary Hamilton counts.

## Replay

```js
function vp(x,p){if(x===0n)return Infinity;let c=0;while(x%BigInt(p)===0n){x/=BigInt(p);c++}return c}
function bin(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
let count=0;
for(let [p,b] of [[2,2],[2,4],[2,8],[2,16],[3,3],[3,9],[5,5],[5,25]])
for(let a=1;a<b;a++){if(a%p===0)continue;
 for(let M of [p,2*p,p*p]){let H=[1n];
 for(let n=1;n<=1000;n++)H[n]=(H[n-b]||0n)+BigInt(M)*(H[n-a]||0n);
 for(let n=0;n<=1000;n++){
  let r=0;while((n-a*r)%b!==0)r++;let q=(n-a*r)/b;
  if(q<0){if(H[n]!==0n)throw Error("nonzero")}
  else if(vp(H[n],p)!==r*vp(BigInt(M),p)+vp(bin(q+r,r),p))throw Error([p,b,a,M,n]);
  count++;
 }
 }}
console.log(count); // 141141
```

Archive connections: [p-adic cyclic module renewal](https://github.com/eliottcassidy2000/math/commit/23976533ebc45ea6529afb1def554d23e7fbeb8f) distinguishes the renewal transform and actual indecomposable carriers; [odd characteristic Rule 30 renewal](https://github.com/eliottcassidy2000/math/commit/07ea55ea76af8bdecd8a7a38b81e83b7bf004c0d) has different durations 12,37, with positive entropy rather than a universal binary parity fact; [Kummer clutch carry fiber](https://github.com/eliottcassidy2000/math/commit/8d3b8b22c40dd66086a33d4f75a040364b91b101) separates a higher lift from a collapsed seam. The current exact valuation proof uses arithmetic carries in binomial coefficients, not the geometrical Kummer clutch of the latter. A direct next test is whether an actual tournament-valued contact operation can implement a nonperiodic count selector rather than only this renewal language. No Collatz, Chan–Pak, or Rule 30 central-column theorem is asserted.
