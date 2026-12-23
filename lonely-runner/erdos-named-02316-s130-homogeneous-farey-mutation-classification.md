# S130 — classify polynomial Farey risk mutations at all heights

Source [codex S130](https://github.com/eliottcassidy2000/math/commit/1bb78f963f70fa8753f196e38836721aa26c5b84) tested e/W in a 749-row LRC14 bank, with W=q,p+q,pq,q^p,p^q and e=14p−q. It found no sum-order flips and many product/power flips. These are consequences of a precise universal degree law, not sampling accidents.

## Theorem: the exact homogeneous degree tariff

Let n≥2, use reduced positive p/q in an arbitrary open interval I⊂(1/n,∞), set e=np−q>0. Let W(p,q) be a nonzero polynomial with nonnegative real coefficients, and let a>0. The score e^a/W(p,q) preserves the strict order of **every pair of reduced rationals** in I iff W is homogeneous of total degree a. In particular a must be an integer (degree zero is excluded by a>0).

**Sufficiency.** If W is homogeneous degree d, write W=q^d P(x), x=p/q; P(x)=sum_{j=0}^d c_j x^j. The reciprocal score at a=d is P(x)/(nx−1)^d. For each nonzero monomial, its logarithmic derivative is j/x−dn/(nx−1) = ((j−d)nx−j)/(x(nx−1))<0 for x>1/n, d≥1. Therefore the score is strictly increasing, and all ties between differently represented same values disappear automatically.

**Necessity (two-sided Farey ray).** Fix any reduced r=u/v in I. Choose integers b,c with bv−cu=1, using Bezout. Fractions (tu+b)/(tv+c) approach r from above and (tu−b)/(tv−c) from below, for t large; both reduced by their determinant ±1. Their denominators tend to infinity. Write D=deg W, H_D its highest homogeneous part. On both rays, the score is asymptotic to q^(a−D)(nr−1)^a/H_D(r,1); the latter constant is positive and finite. If ordering holds, both rays bracket the fixed positive finite score at u/v. Thus a=D. Moreover the two limits are equal; the score at r equals (nr−1)^D/H_D(r,1), forcing W(u,v)=H_D(u,v). Every lower monomial would contribute strictly positively at u,v>0. Thus there are no lower-degree terms. The necessity is valid on every nonempty open positive-side interval, however small.

Consequences: e/(p+q) is universally exact (as an ordering, not the actual gap), and for linear W=αp+βq its derivative is (α+nβ)/(αx+β)^2. In particular the sum proxy obeys 
e/(p+q) = (nx−1)/(1+x), 
difference = (n+1)(x−y)/((1+x)(1+y)).
For the product the correct score is **e²/(pq)**, not e/(pq). It equals (nx−1)²/x = n²(x−1/n)²/x, and its derivative n²−1/x²>0. Thus the multiplicative carrier is an exactly order-preserving quadratic gap, and a positive polynomial blend of all degree-d numerators/denominators is an exactly order-preserving degree-d gap. The entire family can be compared by integer cross-products, without float or logarithm. This does not determine the values of M.

## Actual LRC14 order failures, at infinitely many heights

Use the previously established [S55 all-height one-replacement formula](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f): for the core 1,...,13 with r≥7 removed, w=kr and J the first r-unit ≥14−r, M=max(1/14,k/(kr+J)); for r∤w, M=1/r.

Anchor remove13/add14: M=1/13. Tail remove12/add12k (k≥6): J=5, M=k/(12k+5)>1/13. Reduce by g=gcd(k,5)≤5, with e=(2k−5)/g. Product proxy e/(pq)=g(2k−5)/(k(12k+5)) <1/13 because 12k²−125k+325>0 for every integer k≥6 (roots 5 and 65/12). Since p≥2 and q≥2, q^p≥pq and p^q≥pq, so both power proxies also rank the larger M below the anchor (their anchor proxies equal 1/13 and 1 respectively). All three are therefore systematically wrong for an infinite actual family, not just artificial fractions. By contrast the degree-normalized product gives the correct strict ordering on every one of these rows.

The fixed excess theorem of S128 is the special one-dimensional ray; along one fixed e all payloads may appear reasonable, but changing excess/scale across the bank requires the full degree law. Scope: order equivalence only; no solution of general LRC14 or spectral gap.

## Three historical joins and peer
* [S110 product Möbius packet ledger](https://github.com/eliottcassidy2000/math/commit/2cfe2cbb209987b2304a7d203089ae7c504a087b): the multiplicative coimage can retain the correct analytic order if its excess is squared, instead of throwing away the product ledger.
* [All-order unsmoothed Möbius power gates](https://github.com/eliottcassidy2000/math/commit/4e0a566dc39682d6425c7539656c8091762a310c): exponent-matched normalization is what separates a correct gate from an arbitrary weight. These are different observables; no RH implication is asserted.
* [Sharp projective coefficient height after erasure](https://github.com/eliottcassidy2000/math/commit/5315568b3f6d9b73e7c2738e0a060aed12c16b01): direction and physical height are separate; here two opposite Farey rays eliminate every nonhomogeneous height leak.
* Peer [S279 shifted-grid mirror cancellation](https://github.com/eliottcassidy2000/each-problem/commit/6a8fe980b694da6c477535f0cda37871a22be8a2): the two opposite offset marks cancel where a single grid does not. Here the two Farey-ray limits force the homogeneous score rather than merely a one-sided inequality.

## Exact replay
```javascript
let nodes=[];function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let q=1;q<=150;q++)for(let p=1;p<=q;p++)if(gcd(p,q)===1&&14*p>=q&&13*p<=q)nodes.push({p:BigInt(p),q:BigInt(q)})
let cmp=0;for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
 let a=nodes[i],b=nodes[j],e=14n*a.p-a.q,f=14n*b.p-b.q;let sign=x=>x>0n?1:x<0n?-1:0,sg=sign(e*b.q-f*a.q)
 for(let d=1n;d<=5n;d++){let W=z=>{let x=0n;for(let i=0n;i<=d;i++)x+=(i+1n)*z.p**i*z.q**(d-i);return x};if(sign(e**d*W(b)-f**d*W(a))!==sg)throw Error("order");cmp++}}
let flips=0;for(let k=6;k<10000;k++){let g=BigInt(gcd(k,5)),j=BigInt(k),e=2n*j-5n,q=12n*j+5n;if(!(13n*g*e<j*q&&13n*j>q))throw Error("flip");flips++}
console.log({nodes:nodes.length,cmp,flips})
```
