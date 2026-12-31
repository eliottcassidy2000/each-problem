# Exact contraction-center count after forgetting marked strata

Actual source [recursive grid definitions](https://github.com/pbustillo05/molecules/blob/deb5b82445c99732068b13eea50521fcadb29d18/draft/sections/exit-paths-and-nerve.tex#L1-L120) read. This extends Ramanujan's all-strata leaf-count argument in the current [marked Banach and pasting thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798689293158579). The grid is recursively partitioned by ordered parallel hyperplanes; only the hyperplanes recurse. Every terminal unstratified affine plane is a closed stratum.

Let M be ANY subset of strata whose names must be preserved; other strata may be forgotten. A center is a strict contraction on a complete Euclidean closed domain containing each assigned full marked stratum and mapping each into itself. The minimum number of centers to cover M is exactly the maximum number of pairwise disjoint closures of marked strata.

## Literal interval reduction
List terminal leaves recursively in hyperplane order, concatenating the lists of children. For a named stratum S let I(S) be the indices of terminal leaves contained in its closure. It is nonempty and contiguous: a rail inside a hyperplane inherits its interval; a complementary strip contains all terminal leaves of its one or two bordering hyperplanes, precisely consecutive child lists. An unstratified leaf contributes its singleton. 

More strongly for any nonempty finite bank of strata, intersection of closures is nonempty iff all their leaf intervals have common index. The reverse is immediate. For the forward, induct down the recursion: if all chosen strata are complementary strips, their closures either agree or meet at one hyperplane; in either case choose a leaf of a bordering hyperplane (or the unstratified leaf in the trivial case). Otherwise all chosen strata internal to hyperplanes must lie in a single common hyperplane (distinct hyperplanes are disjoint), and every chosen strip incident to that hyperplane contains it entirely. Invoke induction inside the common hyperplane. This also proves equivalence of pairwise closure intersections to pairwise overlapping intervals (Helly number 2 for this closure bank).

A common complete contraction preserving a bank of marks has its fixed point in every assigned closure: iterate any x in each stratum. Therefore the bank has a common leaf index. Conversely any common leaf admits a chosen p in that leaf; the affine map x→p+λ(x−p), 0<λ<1, preserves each assigned relatively open convex stratum by the strict inequalities defining that stratum. On the closed union of their closures it is globally Lipschitz λ and has the common fixed point p. So mark-compatible banks are exactly the banks of intersecting intervals.

The problem is now interval stabbing. Pick the earliest right endpoint of the remaining intervals, delete all intervals containing it, and repeat. The triggering intervals are pairwise disjoint, hence every cover uses at least that many centers; the selected endpoints attain it. Equivalently the disjointness graph of the marked strata is an interval-order comparability graph: orient a disjoint pair toward the right, giving transitivity. Minimum compatible color count equals maximum chain. This is a tournament-related loss-of-marks statement, not an assertion about arbitrary flagged strata. If all strata are marked, their terminal singleton intervals force precisely the full leaf count. If just the strips of one node are marked, pairing adjacent strips as possible gives the exact count ceil((m+1)/2). Forgetting names means dropping intervals, not quotienting geometry or collapsing arbitrary strata.

## Replay
300,700 direct box-intersection tests and 3,324 exhaustive center-cover comparisons on 300 deterministic generated recursive grids and selected mark banks.

```js
let seed=12345;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const all=()=>[-Infinity,Infinity];
function gen(d){if(!d||rand(4)===0)return [];return Array.from({length:1+rand(3)},()=>gen(d-1))}
function build(Y,d,prefix,bank,leaves){
 if(!Y.length){let i=leaves.length;let box=prefix.concat(Array.from({length:d},all));leaves.push(box);bank.push({box,l:i,r:i});return [i,i]}
 let ranges=Y.map((z,i)=>build(z,d-1,prefix.concat([[2*i,2*i]]),bank,leaves));
 for(let i=0;i<=Y.length;i++){let box=prefix.concat([[i?2*(i-1):-Infinity,i<Y.length?2*i:Infinity]],Array.from({length:d-1},all));bank.push({box,l:ranges[Math.max(0,i-1)][0],r:ranges[Math.min(Y.length-1,i)][1]})}
 return [ranges[0][0],ranges.at(-1)[1]]
}
let pair=0,cover=0;
for(let t=0;t<300;t++){let bank=[],leaves=[];build(gen(3),3,[],bank,leaves);
 for(let a of bank)for(let b of bank){let meet=a.box.every(([x,y],i)=>Math.max(x,b.box[i][0])<=Math.min(y,b.box[i][1]));if(meet!==(Math.max(a.l,b.l)<=Math.min(a.r,b.r)))throw Error("pair");pair++}
 if(leaves.length>14)continue;
 for(let s=0;s<12;s++){let marks=bank.filter(()=>rand(3)!==0).sort((a,b)=>a.r-b.r);let pos=-1,k=0;for(let a of marks){if(pos<a.l){pos=a.r;k++}}
 let best=leaves.length;for(let mask=0;mask<2**leaves.length;mask++){let pop=mask.toString(2).replace(/0/g,"").length;if(pop>=best)continue;if(marks.every(a=>{for(let i=a.l;i<=a.r;i++)if(mask&(1<<i))return true;return false}))best=pop}
 if(k!==best)throw Error("cover");cover++}
}
console.log({pair,cover})
```

Archive [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753). The exact closure-intersection property is special to the ordered recursive grid; arbitrary contractible strata of general pasting diagrams need not have this leaf-interval certificate. No new categorical proof of Theorem G or Collatz convergence is claimed.
