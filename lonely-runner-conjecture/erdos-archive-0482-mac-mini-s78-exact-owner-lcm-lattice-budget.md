# S78 transfer: exact owner-LCM compiler for the full finite lattice-point budget

[Archived S78](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1519-from-mac-mini-2026-07-01-mac-mini-s78-the-open-core-is.md) identified the pivotal finite-checking theorem. The precise original is Malikiosis–Santos–Schymura [Theorem A, v2](https://arxiv.org/html/2411.06903v2#ThmtheoremA). Their hypothesis is the LRC for k total runners before passing to k+1. For primitive positive k-speed vectors, the full lattice-point sum G(v)=sum over all subsets of gcd of the selected speeds (empty term 1) must be <= B_k=binom(k+1,2)^(k−1) for a counterexample. This is stronger than a height-only or product-only ceiling. At k=13, B=322475487413604782665681. It is not a claim of bounded nonprimitive counterexamples (scaling leaves loneliness unchanged).

Source correction: the archived S78 frontier reference misattributes nine/ten to Rosenfeld alone; [Trakulthongchai's nine/ten theorem](https://arxiv.org/html/2511.22427v1) explicitly refines Rosenfeld's eight-runner method. [Sungkawichai–Trakulthongchai v3](https://arxiv.org/abs/2604.23906v3) claims eleven through thirteen total runners. [Allikvere v2](https://arxiv.org/abs/2609.02604v2) claims fourteen and fifteen. These are computer-assisted results; this session does not independently verify the full certificates. The historical open-core question therefore must be separated from the current wider frontier.

## 1. Exact physical divisor ownership

For each positive integer d let c_d(v)=# {i:d divides v_i}. Using gcd(a_1,...,a_s)=sum_{d|all a_i} phi(d) gives the exact register

    G(v)=2^k + sum_{d>=2} phi(d) (2^c_d(v)−1).

Only divisors of at least one velocity need to be listed. The empty subset contributes 1; the d=1 term on nonempty subsets contributes 2^k−1. This is a complete positive expansion, not a bound from independent primes.

A purported counterexample at target 1/(k+1) must have at least one speed divisible by every q<=k+1: otherwise t=1/q witnesses the target directly. The maximal obligations are q in ((k+1)/2,k+1]; every smaller q divides one of these. Further forced-prime statements, when actually certified by the Rosenfeld-type modular sieve, add obligations. No assertion that the old proposed bank 17,19,23 is sufficient or all certified here.

## 2. Exact optimal bound from any finite bank of obligations

Given a finite list D of mandatory divisors and k named bins, enumerate owner assignments f:D->[k]. Put w_i=lcm{d:f(d)=i}, taking lcm(empty)=1. For any actual velocity vector satisfying the bank, select one actual owner of each divisor, obtaining w_i|v_i. Thus c_d(w)<=c_d(v) simultaneously for ALL divisors, and G(w)<=G(v). Conversely every such w satisfies the divisor obligations. Hence the minimum of G over the relaxed positive-velocity feasibility problem is EXACTLY the finite minimum over owner assignments; no arbitrary speed search is needed.

When analyzing primitive counterexamples, discard assignments where gcd(w_1,...,w_k)>1. Under the smaller-order LRC hypothesis one may even discard every assignment where c_p(w)>=k−1 for some prime p, by the usual pre-jump reduction [Trakulthongchai Lemma 3.2](https://arxiv.org/html/2511.22427v1#S3). Both are monotone obstructions: if they hold for w they hold for the original v (in the primitive case). Retaining repeated 1 values in w is intentional; imposing distinctness on w would incorrectly exclude valid owner minima. They are compressed divisibility cores, not actual counterexamples.

If the minimum exceeds B_k the entire bank is certified incompatible with a primitive counterexample assuming the preceding order. This is a finite set-partition compiler rather than the scalar AM–GM product estimate. At each assignment prefix G is monotone, so exact branch pruning by a known incumbent or threshold is valid. Positive divisor weights also show why simply separating all atoms is not always best. The key advantage is retaining actual shared divisor contributions. This supplies an alternative certificate interface, not a claim of globally more efficient search than the established prime sieve.

## 3. Exact small bank replay

The table gives min G in the relaxed problem with the pre-jump exclusions, for the compulsory bank and additionally one *conditional* bank. Empty bins are padded by 1. Counts are the terminal partition visits after identical current-lcm bins are merged.

|k moving speeds|bank D|min G|one optimal nontrivial bin list|visits|
|---:|---|---:|---|---:|
|3|3,4|13|3,4|2|
|4|3,4,5|25|3,4,5|5|
|5|4,5,6|45|4,5,6|5|
|6|4,5,6,7|83|4,5,6,7|15|
|7|5,6,7,8|151|5,6,7,8|15|
|8|5,6,7,8,9|289|5,6,7,8,9|52|
|9|6,7,8,9,10|553|6,7,8,9,10|52|
|10|6,7,8,9,10,11|1075|6,7,8,9,10,11|203|
|11|7,8,9,10,11,12|2107|7,24,9,10,11|203|
|12|7,8,9,10,11,12,13|4167|7,24,9,10,11,13|877|
|13|8,9,10,11,12,13,14|8273|24,9,10,11,13,14|877|
|14|8,9,10,11,12,13,14,15|16489|24,9,10,11,13,14,15|4140|
|15|9,10,11,12,13,14,15,16|32885|9,10,11,12,13,14,15,16|4140|
|13|8,9,10,11,12,13,14,17,19,23|8329|24,9,10,11,13,14,17,19,23|115975|

In particular k=13 has optimal compulsory core 24,9,10,11,13,14 with seven unit padding bins. Combining 8 and 12 in one bin increases the volume sum by four (24 versus 20) but decreases the gcd subset charge by more. The extra three-prime bank would yield 8329, conditional on those actual modular certifications. That is nowhere near B_13; the result quantifies precisely why this tiny bank alone cannot settle the problem. Most importantly the nontrivial merge at k=11..14 disproves the naive additive-owner optimization.

Replay (all entries in this table are exact integers of safe JS size; for arbitrary large bank use BigInt):

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function phi(d){let u=d,p=d;for(let j=2;j*j<=u;j++)if(u%j===0){p=p/j*(j-1);while(u%j===0)u/=j}return u>1?p/u*(u-1):p}
function audit(k,bank){let best=Infinity,bs=[],c=0,v=[];
 function go(i){
 if(i===bank.length){c++;let counts=new Map();
 for(let x of v)for(let d=1;d*d<=x;d++)if(x%d===0){
 counts.set(d,(counts.get(d)||0)+1);
 if(d*d!==x)counts.set(x/d,(counts.get(x/d)||0)+1)}
 if([...counts].some(([d,n])=>d>1&&n>=k-1))return;
 let cost=2**k;for(const [d,m]of counts)if(d>1)cost+=phi(d)*(2**m-1);
 if(cost<best){best=cost;bs=v.slice()}return}
 let a=bank[i],seen=new Set;for(let j=0;j<v.length;j++){
 if(seen.has(v[j]))continue;seen.add(v[j]);let old=v[j];
 v[j]=old/gcd(old,a)*a;go(i+1);v[j]=old}
 if(v.length<k){v.push(a);go(i+1);v.pop()}}
 go(0);return {best,bs,c}}
```

The conceptual link to the archive is the [S77 double-slot proof](https://github.com/eliottcassidy2000/each-problem/commit/54292781234c743a6fb4a2c2254b64cda743a4e9): a physical owner restriction persists after dropping the other information, but a mere scalar total can miss which sites share that owner. Compare [peer's full coefficient-incidence shell](https://github.com/eliottcassidy2000/each-problem/commit/ac2c745bd8734bacc1340db4ab67437b96e141a4); both keep all joint intersections. Here the weighting is exactly totient times the number of nonempty subsets, a divisor-lattice analogue of the previously studied F=U+S board.

No proof of unrestricted LRC, no claim that promising prime candidates are already forced, and no full independent re-run of the published 14/15-runner certificate.
