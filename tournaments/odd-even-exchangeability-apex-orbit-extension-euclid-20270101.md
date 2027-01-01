# Odd/even numerical exchangeability: exact one-step extension and apex orbit weights

31 December 2026 / 1 January 2027. Independent proof and replay. Motivation: [Glazer's actual P5 definition, lines 76–105](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105), [two-root rigidity](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md), [regularizing-apex Gram identity](https://github.com/eliottcassidy2000/each-problem/commit/0490f130640b2599ece8d4243685cf1010f5ebd4). P5 is qualitative weak independence (a nullity implication), not numerical exchangeability. These theorems concern ordinary finite probability laws only.

## Theorem 1

For every permutation-exchangeable law μ supported on regular tournaments of odd order N=2m+1≥3, the minimum total variation distance to the N-site marginal of an exchangeable law at N+1 is exactly 1−2/(N+1).

Proof: call a vertex good if deletion leaves a regular tournament. If two or more are good, every vertex in the parent has outdegree m or m+1 (for each vertex choose a different good vertex and use the remaining degree m). Each degree-m vertex must lose to every good vertex other than itself; each degree-(m+1) vertex must beat every good vertex other than itself. Two good vertices on either same shore would require mutually contradictory arc directions. Thus at most two good vertices and any exchangeable marginal has regular mass ≤2/(N+1). Taking the event regular gives the TV lower bound. For equality, sample T from μ, duplicate any vertex with identical external views, put one oriented arc between the copies, uniformly relabel the resulting parent. Both twin deletions produce T up to isomorphism, hence exactly two deletions produce regular cards. The marginal has regular part 2μ/(N+1), with the remainder disjointly supported, giving equality.

## Theorem 2

Let μ be an exchangeable law supported on near-regular tournaments of even order n=2m≥4 (scores m−1 or m). Each near-regular board has a unique regular apex completion T of order n+1: the apex beats every low-score site and loses to every high-score site. Partition the even isomorphism types into fibers by this completion type. Within each T-fiber, cards correspond bijectively to vertex orbits of Aut(T); a deletion isomorphism necessarily extends to the completions by the unique apex rule.

Then μ admits a one-step exchangeable extension iff within every completion fiber of positive μ mass its conditional probabilities on the card types are exactly the sizes of the corresponding vertex orbits divided by n+1. The extension is unique. No such extension can extend another step, by Theorem 1.

Proof: if there is an extension, every labeled deletion has near-regular law a.s.; the finite intersection of all such deletion events has probability 1. In a parent of order 2m+1, every vertex degree lies in {m−1,m,m+1} by any deletion not at that vertex. A degree m−1 vertex has an outneighbor since m≥2; deleting that outneighbor would give degree m−2. A vertex of degree m+1 has an inneighbor since its indegree m−1≥1; deleting the inneighbor would leave degree m+1. Therefore the parent is regular. An exchangeable law on any particular parent type is uniform on its relabelings, so the card probabilities must be the orbit proportions. Conversely the law sampling completion types by their μ fiber masses and uniformly relabeling gives precisely μ if these equalities hold. Both the parent support and its type distribution are forced. In particular a one-type even law extends iff its regular apex completion is vertex transitive.

Example: reverse cycle 0→2→4→0 in the seven-site carousel with steps {1,2,3}. The regular parent has Aut orbits {0,3,5}, {1,4,6}, {2}. Minimum unsigned lexicographic arc masks of the even cards are 345,344,408 respectively (arc i→j for i<j gives bit1). The isolated cards are individually regular-completable but their exchangeable laws do not extend. Their 3:3:1 mixture extends uniquely. This separates completion of each object from completion of a law.

## Two-root tape: exact common marginal, marked distinction

For a skew sign adjacency A with zero diagonal, at distinct roots i,j write the tape A_ik A_jk over all M remaining vertices. Conditional on named pair, the uniformly shuffled tape has plus quota (M+g)/2 with g=(AA^t)_ij. In a doubly regular tournament on 4t+3 sites g=−1, so M=4t+1 and the plus quota is 2t. Delete an apex. The remaining even board has M'=4t for each ordered pair of distinct roots and g'=−1−A_i,apex A_j,apex. On same score shores the plus quota is 2t−1, on opposite shores it is 2t. The exact same-shore probability is **2t/(4t+1)**, since each of the two shores has 2t+1 vertices. This equals the chance of removing a plus from the odd tape. Thus the unmarked even tape law is exactly the one-leaf restriction of the odd one, for every common tape length. The two distinct leaf signs have covariance −(4t+2)/(4t+1)^2. Yet same-shore conditioning shifts the maximal all-plus support by one. Forgetting the marked deletion shore preserves these unmarked observations but does not preserve the conditional law.

## Replay

Exhaust every labeled tournament at orders 4 and 6. Counts by number 0,1,2 regular deletions: (24,16,24) and (28880,3168,720). Independent direct 7! permutation enumeration found three automorphisms in the example, the listed orbits, and all seven deletion minima by separate 6! searches. For Paley orders 7,11,19,23,31 the even Gram pair histograms (-2,0) were (12,18),(40,50),(144,162),(220,242),(420,450); all individual pairs satisfy the marked shore law.

```js
for(let n of [4,6]) {
 let z=Array(3).fill(0);
 for(let mask=0;mask<2**(n*(n-1)/2);mask++){
  let r=Array(n).fill(0),s=Array(n).fill(0),k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){
   let [a,b]=mask>>k&1?[i,j]:[j,i];r[a]|=1<<b;s[a]++;
  }
  let good=0;
  for(let v=0;v<n;v++) if(s.every((d,u)=>u===v||d-((r[u]>>v)&1)===(n-2)/2))good++;
  z[good]++;
 }
 console.log(n,z);
}
function perms(a){return a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(x=>[v,...x]))}
let B=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>[1,2,3].includes((j-i+7)%7)?1:0));
for(let [a,b] of [[0,2],[2,4],[4,0]]){B[a][b]^=1;B[b][a]^=1}
let O=Array.from({length:7},()=>new Set);
for(let p of perms([...Array(7).keys()]))if(B.every((row,i)=>row.every((x,j)=>x===B[p[i]][p[j]])))p.forEach((j,i)=>O[i].add(j));
console.log(O.map(x=>[...x].sort()));
for(let d=0;d<7;d++){
 let best=Infinity;
 for(let p of perms([...Array(7).keys()].filter(i=>i!==d))){
  let s=0,k=0;
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++,k++)s|=B[p[i]][p[j]]<<k;
  best=Math.min(best,s);
 }
 console.log(d,best);
}
for(let p of [7,11,19,23,31]){
 let R=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 let A=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>i===j?0:R.has((j-i+p)%p)?1:-1));
 let h={};
 for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i!==j){
  let g=0;for(let k=1;k<p;k++)g+=A[i][k]*A[j][k];
  if(g!==(A[i][0]===A[j][0]?-2:0))throw Error("Gram");
  h[g]=(h[g]??0)+1;
 }
 console.log(p,h);
}
```

No general P5 nullity representation is asserted. Next: can unmarked support information recognize the required orbit mixture, or are named deletion orbits necessary even when common low-order tapes agree?
