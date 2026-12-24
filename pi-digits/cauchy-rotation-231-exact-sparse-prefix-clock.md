# Exact sparse prefix graph for restricted-decimal rational separation

2026-12-24 · Cauchy rotation 231/5413. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md).

**Theorem.** Given q>1 coprime to 10 and its distinct prime factors, the longest initial 6/7 run among all reduced fractions u/q, 0<u<q, can be computed exactly, including an infinite run if present, with O(2^ω(q) q^δ + log q·2^ω(q)) arithmetic operations (δ=log_10 2), O(q^δ+2^ω(q)) storage. Factoring q itself is not included. In the nonempty long-prefix case no factorization is needed, and O(q^δ) arithmetic operations and storage suffice (gcd treated as an arithmetic macro; bit complexity includes polylog factors).

Let L=ceil(log_10 q), B=10^L. Each of the 2^L words gives at most one integer u in [qw/B,q(w+1)/B), since q/B≤1; test gcd(u,q)=1. The resulting set T contains at most 2 q^δ points. If T is nonempty, build the induced directed graph of permutation u↦10u mod q. Its components are paths or cycles. A cycle certifies an infinite run. Otherwise a path of v vertices gives exactly L+v−1 clean digits when started at its first vertex: every successive L-window is clean until the first exit. Conversely every run ≥L arises this way. Dynamic programming from path endpoints, or memoized forward traversal, computes all lengths in linear work in |T|. If the archive's radical M>1 holds, its packing theorem precludes cycles.

If T is empty, test prefix lengths L−1,L−2,... down to 1. For a prefix cylinder's integer interval [a,b), use Möbius inclusion–exclusion Σ_{d|rad(q)} μ(d)(floor((b−1)/d)−floor((a−1)/d)). The first nonempty level gives the exact maximum; locate a witness by binary search within that interval. Total cylinders across shorter levels <2^L. This proves complexity. For the found finite maximum R, every x whose digits are all 6/7 satisfies |x−u/q|≥1/(q·10^(R+1)) after matching the fractional part: equality at a grid endpoint cannot occur for reduced q coprime to10. This bound is universal for that denominator, stronger than a coarse packing ceiling whenever R is smaller.

At q=83349, L=5, exactly **12** reduced residues enter T, and the longest path contains **2** vertices, starting 56492, so R=6 and the archive's exact denominator certificate is recovered without enumerating all numerators. The same finite graph handles the possible q=3 infinite case without invoking the radical hypothesis.

Independent controls: all 479 q in [3,1200] coprime to 10 matched complete numerator scan, plus q83349. Reproduction: 
```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function exact(q,ps){q=BigInt(q);let B=1n,L=0,W=[0n];while(B<q){B*=10n;L++;W=W.flatMap(w=>[10n*w+6n,10n*w+7n])}
const ceil=(x,y)=>(x+y-1n)/y;let A=new Set();
for(let w of W){let u=ceil(q*w,B);if(u<ceil(q*(w+1n),B)&&gcd(u,q)===1n)A.add(u)}
if(A.size){let memo=new Map(),best=0,seed=0n;for(let u of A){let path=[],x=u,vis=new Set();while(A.has(x)&&!memo.has(x)&&!vis.has(x)){vis.add(x);path.push(x);x=10n*x%q}if(vis.has(x))return {max:Infinity,u:String(x),N:A.size};let n=memo.get(x)||0;for(let i=path.length-1;i>=0;i--){memo.set(path[i],++n);if(L+n-1>best){best=L+n-1;seed=path[i]}}}return {max:best,u:String(seed),N:A.size}}
let terms=[[1n,1n]];for(let p of ps)terms=terms.concat(terms.map(([d,s])=>[d*BigInt(p),-s]));const count=(a,b)=>terms.reduce((s,[d,e])=>s+e*((b-1n)/d-(a-1n)/d),0n);
while(L>0){L--;B/=10n;W=[...new Set(W.map(w=>w/10n))];for(let w of W){let a=ceil(q*w,B),b=ceil(q*(w+1n),B);if(a<1n)a=1n;if(a>=b||count(a,b)===0n)continue;let l=a,h=b-1n;while(l<h){let m=(l+h)/2n;if(count(a,m+1n)>0n)h=m;else l=m+1n;}return{max:L,u:String(l),N:0}}}return{max:0,u:"1",N:0}}
console.log(exact(83349,[3,7]));
```
For pure arithmetic complexity, hashing sets/maps of O(log q)-bit keys is expected O(1) per operation; sorting/binary search gives deterministic polylog overhead.

Three archive roots: [Ferrers seam rigidity](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff), [missing affine slot clock](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53), [named signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640). Fermat's [joint base2 and base3/2 self-affine limit](https://github.com/eliottcassidy2000/each-problem/commit/410e939b177835e1f595a92fcaa31513674a0360) shares the crucial distinction: the named single digit word determines simultaneous occupancy. Here consecutive named windows reduce the true denominator clock to an induced path graph rather than independent phase maxima. No pi-specific approximant availability established.
