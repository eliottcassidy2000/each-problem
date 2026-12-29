# Component factorization of even-graph fingerprints and the sharp non-self-converse disjointness onset

[Historical source S155](https://github.com/eliottcassidy2000/math/commit/effe03be244372a8688fb25676acfe6de6dfde34) uses the descending fixed Hamilton spine and the XOR of fundamental cycles of switched chords. Here NS means non-self-converse, not nonstrong.

**Theorem.** For an ordered join of strongly connected components T_i, its set of unmarked even fingerprints is exactly the set of disjoint unions of one fingerprint from each T_i. Every two NS classes at order five share a triangle fingerprint (with two isolated vertices). But for every n>=6 there are two NS classes with disjoint fingerprint sets.

Proof of factorization: a Hamilton path visits each strongly connected component as one contiguous block in condensation order; it cannot cross a cut and return. Under the descending spine convention all intercomponent arcs are default descending arcs, so no intercomponent chord is flipped. Each fundamental cycle stays within its component interval. Conversely concatenate arbitrary component Hamilton paths in the forced condensation order. In particular, the component order is invisible to the entire fingerprint set, not just a single fingerprint. Permutations of a multiset of components form a clique of size r!/prod multiplicity! in the half-square. Padding by an equal number of singleton components preserves both equality and disjointness of fingerprint sets, since one can cancel those isolates from a graph isomorphism.

## Triangle cutoff

Let R_s be the descending transitive tournament on s vertices with the extreme arc reversed. It has a directed Hamilton cycle and is strong. For s>=5 it has two vertices of score 1 and two vertices of score s-2. We show that no fixed-spine presentation of R_s has an even graph consisting of a triangle and isolates.

Put the triangle at positions a<b<c (zero-based). The unique fundamental-cycle basis chart for that even graph reverses exactly its nonconsecutive sides. In particular a->c is reversed; the interval [a,c] is strong by the descending path and this arc. All positions outside it are singleton components. Strength of R_s forces a=0,c=s-1. Write u=b-a,v=c-b. If u>=2, a has score 2 and the second position has score 1. The middle vertex b has score u if v>=2 (one win gained, one lost), or u-1=s-3 if v=1. The last vertex has score s-2 or s-3. Every other position retains its original score. Consequently exactly one vertex has score 1, contradicting R_s. If u=1, v>=2, take converse and reflect the spine; the preceding case now gives exactly one vertex of score s-2, also a contradiction. Thus the triangle landmark fails for all s>=5. It occurs at s=3, and at s=4 the triangle with gaps 1,2 gives the unique strong four-vertex class R_4.

For n>=6 choose R_3 followed by n-3 singleton components, and R_5 followed by n-5 singleton components. Both are NS: their nontrivial component is at just one end of the ordered condensation. The first has only the triangle fingerprint; the second has none by the score obstruction. More generally any 5<=s<n gives a padded R_s witness against the padded R_3.

## Exact finite boundary and replay

Every tournament has a Hamilton path by insertion. Thus enumerating fixed-spine masks covers all classes. Canonicalize by all vertex permutations; use lexicographic unordered pairs (i,j), i<j, and encode an ascending arc by one (even graphs use ordinary edge indicator). At n=5 the four NS canonical codes 2,4,9,11 have fingerprint sets {19}, {19,54}, {19,54}, {19}. Code 19 represents a triangle plus two isolates. At n=4 both NS classes also share a triangle; at n=6 the census finds 44 NS classes, 192 disjoint pairs. This confirms exact onset, not an asymptotic claim about mixed SC-NS ribs.

```js
for(let n=3;n<=6;n++){
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const ix=Array.from({length:n},()=>Array(n).fill(-1));
 pairs.forEach(([i,j],s)=>{ix[i][j]=ix[j][i]=s});
 const chords=pairs.filter(([i,j])=>j-i>1);
 const perms=a=>a.length<2?[a]:a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[v,...b]));
 const pm=perms([...Array(n).keys()]).map(p=>pairs.map(([i,j])=>[1<<ix[p[i]][p[j]],p[i]>p[j]]));
 const full=(1<<pairs.length)-1;
 function canon(mask,t){
  let best=Infinity;
  for(let q of pm){let y=0;for(let i=0;i<pairs.length;i++)if(((mask>>i)&1)^(t&&q[i][1]?1:0))y|=q[i][0];best=Math.min(best,y);}
  return best;
 }
 const F=new Map();
 for(let b=0;b<1<<chords.length;b++){
  let t=0,e=0;
  chords.forEach(([i,j],q)=>{if(b>>q&1){t|=1<<ix[i][j];e^=1<<ix[i][j];for(let l=i;l<j;l++)e^=1<<ix[l][l+1];}});
  const tc=canon(t,1),ec=canon(e,0);
  if(!F.has(tc))F.set(tc,new Set());F.get(tc).add(ec);
 }
 const NS=[...F].filter(([tc])=>canon(tc^full,1)!==tc);
 let dis=0;for(let i=0;i<NS.length;i++)for(let j=i+1;j<NS.length;j++)if(![...NS[i][1]].some(x=>NS[j][1].has(x)))dis++;
 console.log(n,F.size,NS.length,dis,n===5?NS.map(([x,e])=>[x,[...e]]):"");
}
```

Archive parallels: [S152's one-return height](https://github.com/eliottcassidy2000/math/commit/cb48c38227771499e019aa5805282b149e1bc940), [S151's component symmetry product](https://github.com/eliottcassidy2000/math/commit/83af8c6454f6d94e3b46cdf38571bf09b78c7463), [S155's rib observation](https://github.com/eliottcassidy2000/math/commit/effe03be244372a8688fb25676acfe6de6dfde34). [Nemenyi's named path bank](https://github.com/eliottcassidy2000/each-problem/commit/ff3640fa5676b8a10d902a989acbd3c1cbcfd0e3) describes a finer observer on R_s; [Cauchy's black giant component](https://github.com/eliottcassidy2000/each-problem/commit/49853146646c02322c8b9245d8691590c97b978c) concerns another even-graph convention, so connectivity there cannot imply this fingerprint is common. Next: classify all cycle lengths occurring as one-cycle landmarks of R_s. No full Chan–Pak or Collatz claim.
