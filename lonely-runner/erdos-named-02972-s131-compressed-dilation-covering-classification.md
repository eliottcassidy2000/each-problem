# Complete compressed dilated-AP one-stranger classification
2027-01-01. Named transfer 690/5399, logical index 2972, Klein S131. [Actual source receipt](https://github.com/eliottcassidy2000/math/commit/71220d55564002f2179c56f856f04e76c976059b): S131 retracts the unqualified compressed floor 1/13, with {2,4,...,24,182} attaining 7/92. Source computation scans finite numerator/denominator boxes; the corrected primitive floor remains open in general. Here we resolve the complete named dilated-AP one-stranger family at all heights and explain exactly how scaling can hide a missing divisor.

For n>=4,d>=1, let S=d{1,...,n−1} union {m} with m a positive outsider. Covering means every integer q in [2,n+1] divides some speed. Compressed means largest speed <= n times second largest.

**Theorem.** Covering is equivalent to
```
(gcd(d,n)>1 or n|m) AND (gcd(d,n+1)>1 or n+1|m).
```
For compressed covering S, the clearance M is 1/n, EXCEPT precisely when
```
gcd(d,n+1)>1,    m=dnk,    1<=k<=n−1.
```
In that case M=k/(nk+1). In particular every primitive compressed covering member has M=1/n. At a fixed dilation d with gcd(d,n+1)>1, there are exactly n−1 below-1/n compressed covering members, with minimum 1/(n+1) uniquely at m=dn, not at the source's k=7. If gcd(d,n+1)=1 there are no below-floor members. The least dilation permitting a below-floor member is the smallest prime divisor of n+1.

Proof: q divides some d i with 1<=i<=n−1 iff q/gcd(q,d)<=n−1. This is automatic for q<=n−1; for q=n,n+1 it holds iff gcd(q,d)>1. Thus the two stated guards are necessary/sufficient. The all-height AP one-stranger theorem [S126](https://github.com/eliottcassidy2000/each-problem/commit/e6e71510a8a1792e12084da12546c0de3e0780d2) gives M=1/n except if m=dnk, in which case M=k/(nk+1)<1/n. Now m is largest, and compression iff dn k<= n d(n−1), exactly k<=n−1. In that range n+1 cannot divide k; because gcd(n,n+1)=1, the n+1 covering guard requires gcd(d,n+1)>1. Conversely these conditions are sufficient. The family then has gcd(S)=d>1. The function k/(nk+1) strictly increases with k; the claims follow. Source example n=13,d=2,k=7 gives M=7/92, whereas k=1 is the tighter even AP 2{1,...,13}. For n=13,d=3,m=182 the exact clearance is 1/13 because 39 does not divide 182, as the source reports. The primitive uncompressed exception necessarily has d=1 and m=n(n+1)h (h>=1), with M=(n+1)h/[n(n+1)h+1]. For d>1 and gcd(d,m)=1, the n-fold stranger exception is impossible even without compression.

## Arbitrary normalized families: exact missing-divisor scaling gate
Write any S=cW where c=gcd(S), W primitive. Covering S is equivalent to the family of finite OR constraints: for every q in [2,n+1], some w in W satisfies (q/gcd(q,w))|c. Thus the divisibility-minimal scalings that give covering are exactly the divisibility-minimal elements of the finite bank
```
{ lcm_{q=2}^{n+1}(q/gcd(q,w_q)): each w_q chosen from W }.
```
This follows from distributing the conjunction of divisibility-ORs; every successful c is a multiple of some generated lcm, then of a minimal one. It gives a sharp normalization audit, not an assumption that cover survives dividing out the common factor. More strongly for any W with M(W)<1/n, all q<=n MUST divide a speed (otherwise t=1/q achieves >=1/n). If such W is not covering, only q=n+1 is missing. Consequently cW becomes covering precisely when c is a multiple of one of (n+1)/gcd(n+1,w), w in W. In this noncovering case M(W)>=1/(n+1); the lower floor is sharp by the above AP example. The physical witnesses lost under common dilation are therefore recovered by a literal named divisor bank; no inference of the unrestricted primitive bound is made.

## Replay
91,052 (n,d,m) cases, n=4..40, d=1..30, m sampled uniformly across the compressed permitted range with step max(1,floor(n*d*(n-1)/80)), checked the exact guards against literal divisibility; 111 below-floor branches observed, all in the classified family. The clearance formula itself is the proved all-height S126 reduction, not a new finite denominator guess.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let n=4;n<=40;n++)for(let d=1;d<=30;d++)for(let m=1;m<=n*d*(n-1);m+=Math.max(1,Math.floor(n*d*(n-1)/80))){
if(m%d===0&&m/d<=n-1)continue;
let S=Array.from({length:n-1},(_,i)=>d*(i+1)).concat(m),cover=Array.from({length:n},(_,i)=>i+2).every(q=>S.some(v=>v%q===0));
let pred=(gcd(n,d)>1||m%n===0)&&(gcd(n+1,d)>1||m%(n+1)===0);
if(cover!==pred)throw Error("cover");
if(cover&&m%(n*d)===0&&(gcd(n+1,d)===1||d===1||m/(n*d)>n-1))throw Error("exception");
checks++}
```

Three fresh source lenses: [Harborth triangular-lattice optimum versus unrestricted planar maximum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-978-from-opus-2026-06-03-opus-s599m-o-unit-distance-n.md) (scope matters); [mod-360360 classified delta-interval slots versus full covering](https://github.com/eliottcassidy2000/math/commit/523fe146375a3537e77ca5b5b4b79ee18715863b) (residue bank is not automatically physical); [missing-region arrangement localization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2717-from-boxeph-2026-07-21-boxeph-s208-the-missing-regio.md) (localize exactly the missing constraints). The [all-height two-stranger resonance](https://github.com/eliottcassidy2000/each-problem/commit/e9660f14474724b59178d8551e2fbeea007994f3) gives a next multi-killer stress test; the peer's [finite saturation atlas](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2) similarly distinguishes actual lag from residue support. This is a full classification of a specific infinite family, not unrestricted LRC or proof of hcomp.