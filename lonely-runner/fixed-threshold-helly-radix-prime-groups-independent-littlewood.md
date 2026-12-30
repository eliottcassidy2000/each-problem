# S601 independent audit and explicit radix prime-group sharpening

The [fixed-threshold abstract Helly theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7bc31c7fa48857adea237ff8de4f9518ffabdea) passes independent review.

For prime p>n, multiplication by a nonzero multiplier permutes the p−1 units; exactly 2 floor(p/n) lie within clearance threshold, giving q_p≤5/6 since n≥3 and p≥5. Greedy averaging shrinks by q_p; a previous numerator excludes no current survivors and need not be repeated. Radius ε satisfying Pε<1/n ensures divisibility gives actual interval safety; an excluded midpoint disproves covering. The anchor language exactly [1,W]: if w>W choose y inside anchor with 1/n<wy<1/2; if w≤W the whole anchor lies in the central cap. W=P/min p≥largest prime for r≥2, so anchor radius <1/p for each center's distance to0. Centers across different prime groups are distinct (reduced denominators are distinct), and sufficiently small rational radius ensures disjointness. Reflection adds identical languages. Removing a full group permits P/p_i; removing the anchor permits P. Every empty subfamily thus needs one interval per group plus anchor. The M=O(log W) estimate (W≥√P) and primorial scale log P~r log r are valid. This is an abstract interval bank, not a common physical runner-derived safe set.

The uniform-rejection probabilistic bound follows by expected survivors<1. A fractional set cover of total weight τ>1 normalizes to per-candidate rejection probability at least1/τ, giving expected survivors≤W exp(−h/τ) and integer certificate size floor(τ log W)+1. For τ=1 any positive-weight row rejects every candidate. This establishes certificate existence, not a general computational lower bound.

## Additional deterministic group with near-matching lower bound

For fixed n≥3 and prime p>n let k be the least positive integer with
    n (n−1)^(k−1) ≥ p.
Select numerators j_i=(n−1)^i mod p, i=0,...,k−1. For a nonzero multiplier mod p every centered residue x has magnitude≥1/p. If all selected midpoint tests were safe, the first has |x|<1/n (strict because p is prime>n). Thus |(n−1)x|<(n−1)/n=1−1/n. Safety at the next numerator precludes a wrap into the ±1/n neighborhood of another integer: under this strict bound, distance ≤1/n is possible only when |(n−1)x|<1/n. Iterating gives |x|<1/[n(n−1)^(k−1)]≤1/p, contradiction. Every nonzero multiplier is excluded by one of these explicitly known numerators. Duplicate numerators if any are dispensable.

Conversely, for k arbitrary midpoint numerators, map each r mod p to the k-dimensional vector ({r j_i/p})_i and partition the unit cube into n^k half-open boxes of side1/n. If p>n^k two distinct residues share a box. Their difference w≠0 mod p has all k fractional distances strictly smaller than1/n, so no group of k midpoint tests can exclude all units. Consequently the minimum midpoint prime-group size is bracketed by
    ceil(log_n p) ≤ k_min ≤ 1+ceil(log_(n−1)(p/n)).
For the actual positive-width interval version within w≤P, choose rational ε<1/(npP) as well: every safe midpoint has clearance margin at least1/(np) from the cap threshold, and the perturbation is <1/(np). Then the midpoint and interval tests coincide throughout this bounded range, so the lower bound also applies to these uniformly small-width groups. This explicit constructive upper estimate does not need probabilistic greedy or floating logarithms.

For n=14, p=17,19,23,29,31,37,41,43,47,53, an independent modular bitset replay confirms the greedy two-numerator groups [1,2] for the first three, [1,3] for the next four, [1,4] for the last three; the sharper explicit group [1,13] works for every listed p. The pigeonhole lower bound makes size2 exact for all these primes.

```js
let rows=[],n=14;
for(let p of [17,19,23,29,31,37,41,43,47,53]){let masks=Array(p).fill(0n);for(let j=1;j<p;j++)for(let w=1;w<p;w++){let r=w*j%p;if(n*Math.min(r,p-r)<=p)masks[j]|=1n<<BigInt(w-1)}
let pop=x=>{let s=0;while(x){x&=x-1n;s++}return s},S=(1n<<BigInt(p-1))-1n,J=[];
while(S){let best=p,jbest;for(let j=1;j<p;j++){let c=pop(S&masks[j]);if(c<best){best=c;jbest=j}}if(best>=pop(S))throw Error("not shrinking");S&=masks[jbest];J.push(jbest)}
let a=BigInt(2*Math.floor(p/n)),b=BigInt(p-1),k=0,L=b,R=1n;while(L>=R){L*=a;R*=b;k++}if(J.length>k)throw Error('bound');let G=[1],v=n;while(v<p){G.push(G.at(-1)*(n-1)%p);v*=n-1;}let B=(1n<<BigInt(p-1))-1n;for(let j of G)B&=masks[j];if(B)throw Error("explicit");rows.push({p,J,bound:k,explicit:G})}
console.log(rows);
```
