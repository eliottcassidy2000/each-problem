# Two incomparable minimal phase collars for the 42,358,000-splice block

Consider the [33-gap block and sharp pinned washout](https://github.com/eliottcassidy2000/each-problem/commit/20511d91109f6c9553091c46f5f730f34938a202) of the first 2^24 prime half-gaps starting at 3. Its zero-based indices are [4567872,4567905), between A=78150773 and B=78151819. Keep only dyadic upper buckets and parities, with the five guards 3,5,7,17,31. Put G=55335. All local endpoint states are units modulo G, including the two *exterior* states which otherwise are free. Let l,r be the numbers of consecutive genuine half-gap observations retained immediately before and after this block. Their candidate gaps can change too.

**Exact criterion.** Both inner phases are forced to their genuine residues 17753 and 18799 if and only if

    (l≥43 and r≥71) or (l≥182 and r≥6).

The minimum total is 114, hence 147 observations including the block. A symmetric collar needs 71 on each side. Only one of the two Pareto optima minimizes total length.

## Proof by five comparisons

Extend the calculation only 240 sites each way. Enumerate the endpoint sets of all paths compatible with both collars by intersecting forward and backward viability at the respective boundaries. The complete lists are:

    l    r      left                 right
    43   71     17753                18799
    182   6     17753                18799
    42  240     17597,17753          18799
    240   5     17753                18799,18919
    181  70     14183,17753          15229,18799

The first two tests suffice by monotonicity. For l≤42 the third test has a rival entering at 17597 and **leaving at the true phase**, so we may replace its entire right collar by the actual continuation of any available length. Similarly the fourth test joins a false exit to the true left phase, so every r≤5 fails independently of l. In the remaining failure rectangle l≤181,r≤70 truncate the fifth witness. Here the false pair must travel together: neither mixed displacement fits, since the sum of the maximum raw increments over the 33 sites is just 1450. This proves the complete criterion for the unit-phase model, not just a scan up to 240. It also covers distant genuine extensions where the initial small guard primes receive their usual equality exception.

When forced, the actual displacement is exactly 1046, because the positive span is at most 1450<G. Thus the set of possible internal words is *exactly* the 42,358,000 pinned words: each joins to the true exterior. The absolute starting value of a more general candidate need not equal A, only its residue does. The incoming difference column is **not** fixed by this argument. The row-112 equality in the pinned result required the true surrounding gaps, and the global two-extra-prime row-238 bound is not inferred here.

## Single-pass discovery method

For each phase, instead of storing each allowable collar length, store its greatest allowable length (capped at a chosen search depth). In a forward scan, initialize every unit at the outer left fence with the full depth. Propagate maxima over legal edges and allow a restart at every unit before the inner left boundary, labeled by the number of left observations still ahead. Do not restart inside the block. Sweep from the right symmetrically. At either inner boundary a false phase with left and right labels i,j excludes the entire rectangle l≤i,r≤j since the two paths concatenate there. Negative labels mean unreachable. Taking the union of these rectangles and retaining maximal corners gives the frontier, without one scan for each collar length. At depth 240 the false maximal corners are exactly (42,240),(181,70),(240,5). The endpoint argument above handles the capped sides.

## Independent five-test replay (JavaScript, no external data)

```js
let g=(a,b)=>b?g(b,a%b):Math.abs(a),G=55335,A=78150773,B=78151819
let P=[];for(let p=A-16000;p<=B+16000;p+=2){let ok=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){ok=false;break}if(ok)P.push(p)}
let n=P.indexOf(A),L=P.indexOf(B)-n,menus=P.slice(1).map((p,i)=>{let h=(p-P[i])/2;let c=1;while(c<h)c*=2;let y=[];for(let k=1+(h%2===0?1:0);k<=c;k+=2)if(k>c/2)y.push(k*2);return y})
let U=Array.from({length:G},(_,x)=>x).filter(x=>g(x,G)==1),unit=new Uint8Array(G);for(let x of U)unit[x]=1
let m=new Int32Array(G),t=0
function step(S,i,s=1){t++;let T=[];for(let z of S)for(let h of menus[n+i]){let v=(z+s*h+G)%G;if(unit[v]&&m[v]!=t){m[v]=t;T.push(v)}}return T}

let C=[ [42,240],[240,5],[181,70],[43,71],[182,6]]
for(let [l,r] of C){let v=U,w=U;for(let i=-l;i<0;i++)v=step(v,i);for(let j=L+r-1;j>=L;j--)w=step(w,j,-1);let p=v,q=w;for(let i=0;i<L;i++){p=step(p,i);q=step(q,L-i-1,-1)}let ps=new Set(p),qs=new Set(q)
console.log([l,r,v.filter(x=>qs.has(x)),w.filter(x=>ps.has(x))])}
let dp=new Map([[A,1n]])
for(let i=0;i<L;i++){
 let v=new Map()
 for(let [x,h] of dp)for(let z of menus[n+i])if(unit[(x+z)%G])v.set(x+z,(v.get(x+z)||0n)+h)
 dp=v
}
console.log([String(dp.get(B)),menus.slice(n,n+L).reduce((z,m)=>z+Math.max(...m),0)])
```

The decimal primes were regenerated locally by trial division. Each menu contains twice the admissible half-gap, so the endpoint motion is in raw units. The last output checks both the literal pinned path count and the upper bound on the span.
