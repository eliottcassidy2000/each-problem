# Overlapping interval charts: exact physical ambiguity even with disagreeing raw planes

The [global marker](https://github.com/eliottcassidy2000/each-problem/commit/c4fe66604d6897339a30b3f74559e06c2b7921c3) gives three candidate decodings per chart. [Cauchy's new caterpillar theorem](https://github.com/eliottcassidy2000/each-problem/commit/080ba05b002656baec4edee0acd5b59cc336d134) assumes equal stored planes on overlaps. Here we remove that assumption, retaining only the named interval geometry. This applies to any local decoder with at most K possible physical arrays per chart, and K=3 for the RGB example.

## Theorem (path transfer for actual fibers)
Given a finite family of nonempty intervals of a linearly ordered discrete site set, each carrying a finite set D_i of distinct possible decoded arrays on its sites, count distinct global arrays on the covered sites whose restrictions belong to every D_i. Allow arbitrary raw input differences. There is an exact K-state transfer after containment filtering. Neither shared raw planes nor rectangular marker relations are required.

1. Deduplicate physical arrays inside each chart. Keep one representative of each inclusion-maximal interval, and assign every other interval to one containing maximal interval. Filter each maximal array by membership of its restriction in every chart assigned to that interval. For equal intervals, the filtering just intersects their array sets.
2. Write the maximal intervals I_1,...,I_s in increasing left-endpoint order. Right endpoints are then strictly increasing as well. Let E_i(x,y)=1 iff the arrays agree on I_i intersect I_(i+1); an empty intersection gives 1.
3. The exact number is
\[
\mathbf1^T E_1 E_2\cdots E_{s-1}\mathbf1,
\]
with variable dimensions |D_i| after filtering. A zero domain means zero configurations. A single chart gives its domain cardinality. An empty collection gives one empty array.

Proof: any site contained in I_i and I_j lies in every intervening I_k. Thus adjacent equality propagates to all common sites via the intervening arrays, whether their raw data match or not. The assignment gives one global array, and two distinct vectors of maximal **physical** arrays cannot give the same global array because restriction recovers the vector. Contained charts merely veto restrictions; once those tests pass, their physical arrays are already specified. This bijection proves the formula. The path boundary needs to retain at most K physical states (and at most K^2 seam entries), not an unbounded two-SAT register; counting uses O(s K^2) integer arithmetic after the literal comparisons and filters.

In particular a reversed three-marker seam can be present even on an interval cover without causing the odd-holonomy counterexample of an arbitrary cyclic chart nerve. However, local nonemptiness of each adjacent seam alone is not sufficient: two successive seams can force disjoint states on their shared middle chart. The transfer, not separate seam checks, is exact. The binary equality case with a common raw plane specializes to Cauchy's caterpillar forest. This is an additional result for arbitrary disagreeing planes, not a claim that all abstract bipartite conflict graphs are caterpillars.

## Stronger communication consequence

At a prefix cut between successive maximal charts, prefix and suffix interact only by the actual array on their common sites I_i intersect I_(i+1). Among extendible prefix assignments let M_0 be the number of distinct boundary arrays that also admit a suffix extension. Their compatible suffix sets are nonempty and disjoint. Null rows can be treated separately. Thus the rectangular cover rank, Boolean rank and ordinary rank over every field are exactly M_0 (nonempty rows), and the nonzero integral Smith factors are all one. This follows by permuting rows/columns into disjoint all-ones blocks. Exact deterministic one-way communication uses ceil(log2(M_0)) bits under the promise of an extendible prefix, or ceil(log2(M_0+1)) if an impossible row occurs. In RGB M_0<=3, so at most two bits suffice even including the impossible state. This extends the [peer's named-neighborhood width theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) for this physical linear geometry, independently of 2-SAT rank failures on arbitrary covers.

## Exact replay

12,000 deterministic pseudo-random tests, moduli 2..5, up to 8 sites and 6 charts, with equal and differing raw tuples, including nested and duplicate intervals. Literal exhaustive all-chart assignment count agrees with the deduplicated maximal-interval dynamic program in every case (6,903 nonempty and 5,097 empty). The following code describes the independent comparison:
```js
let seed=123456789;const rand=n=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n;
function decode(raw,q){return [...new Map([0,1,2].map(t=>{let z=raw.map(([u,v,w])=>t===0?[u,v,w]:t===1?[(u+v)%q,u,(u+w)%q]:[u,(u+v)%q,(u+w)%q]);return[JSON.stringify(z),z]})).values()]}
function match(a,x,b,y){for(let i=Math.max(a.l,b.l);i<=Math.min(a.r,b.r);i++)if(x[i-a.l].join()!=y[i-b.l].join())return false;return true}
function check(cs){let brute=0;function rec(i,choice){if(i===cs.length){brute++;return}for(const z of cs[i].d)if(choice.every((p,j)=>match(cs[i],z,cs[j],p)))rec(i+1,[...choice,z])}rec(0,[]);
let max=cs.filter((a,i)=>!cs.some((b,j)=>j!==i&&b.l<=a.l&&b.r>=a.r&&(b.l<a.l||b.r>a.r||j<i))).sort((a,b)=>a.l-b.l);
let bank=max.map(a=>a.d.slice());for(const c of cs)if(!max.includes(c)){let i=max.findIndex(a=>a.l<=c.l&&a.r>=c.r);bank[i]=bank[i].filter(x=>c.d.some(y=>match(max[i],x,c,y)))}
let v=bank[0].map(x=>1);for(let i=1;i<max.length;i++)v=bank[i].map(y=>bank[i-1].reduce((s,x,j)=>s+v[j]*+match(max[i-1],x,max[i],y),0));let dp=v.reduce((x,y)=>x+y,0);if(dp!==brute)throw Error([brute,dp]);return brute}
let good=0,zero=0;for(let t=0;t<12000;t++){let q=2+rand(4),N=3+rand(6),M=1+rand(6),global=Array.from({length:N},()=>[rand(q),rand(q),rand(q)]),cs=[];for(let j=0;j<M;j++){let l=rand(N),r=l+rand(N-l),raw=global.slice(l,r+1).map(a=>t%2?a:[rand(q),rand(q),rand(q)]);cs.push({l,r,d:decode(raw,q)})}if(check(cs))good++;else zero++}
if(good!==6903||zero!==5097)throw Error([good,zero]);
```

## Prime-gap transfer and limits

Apply the theorem to *named* raw gap intervals bearing finite candidate gap arrays; a complete separator's gap word is the state. A Gilbreath cell of depth t uses the interval [j,j+t] of top-row gaps; the line geometry is therefore literal. For each proposed finite-domain bank, the check certifies global completions exactly; it cannot claim that actual prime gaps satisfy a K=3 decoder unless those local domains are separately proved. The count of completions after a four-integer cap may be much larger than three. For an apex target one can filter an actual containing chart by that target or extend the state to retain the target's complete dependency window. No conjecture about prime distribution follows from the transfer alone.

Archive roots: [two-prime ordering and split-cost caterpillar](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/gauss_two_prime_height_order_caterpillar_obstruction_20261212.md), [branching junction-tree obstruction](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/nemenyi-junction-tree-star-stable-set-obstruction.md), [Gilbreath Lucas interval raw-query costs](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-lucas-interval-exact-raw-query-costs.md). The path vs branching separation is structural; the decoder is not a model of actual prime adjacency without further arithmetic.
