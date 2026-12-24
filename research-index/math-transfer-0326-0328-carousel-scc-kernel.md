# Bounded rooted-carousel kernel: keep only the SCC windows

Fix a root of a regular tournament on 2m+1 vertices. Let C be the combined count of cyclic triples in its two shores. Use the score-sorted shore orders O_1,…,O_m and I_1,…,I_m from the [weighted staircase repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). In each shore, SCCs are consecutive under score sorting: every vertex of an earlier SCC beats every vertex of a later one, so their internal score ranges are strictly separated. Let K consist of the indices lying in a nontrivial SCC on either shore. Then:

1. Deleting the pairs (I_i,O_i) for i outside K produces a rooted regular tournament on at most 6C+1 vertices with exactly the same deficit and all the same named discrepancies from its chart carousel.
2. The retained vertex set is canonical for the marked root, independent of ties inside shore SCCs, and minimal among subsets obtained by deleting whole paired indices while preserving C.
3. At an aligned gap after index k, inserting z spectator pairs with baseline carousel incidences raises C by exactly z(P_O(k)+P_I(k)), where P denotes the number of backward internal arcs crossing the named shore cut. Thus precisely the common SCC boundaries allow zero-cost padding in this chart.

These are support and size-reduction statements, not a claim that a globally minimum edit to an arbitrary carousel can always be chosen to stay inside the retained indices.

## Prefix law and compression

Use the **interleaved accounting order** I_1,O_1,…,I_m,O_m, not the final carousel's circular order. A forward-in-shore baseline arc gives a degree transfer to the later vertex when reversed. Every baseline cross arc, on the other hand, points from later to earlier in the opposite sense of scores: the later vertex is the winner (O_i beats I_j iff j≤i). Thus reversing a cross arc transfers one win from later to earlier. The two boards have identical outdegrees, including at the root, so on each prefix cut the number of erroneous cross arcs crossing it equals the number of backward internal arcs crossing it. More explicitly the load immediately after I_k is P_O(k−1)+P_I(k), and immediately after O_k it is P_O(k)+P_I(k).

Since backward arcs have endpoints in one SCC, every pair outside K has no error incident to it: both its sites are outside all nonzero cut intervals. At those sites every incident edge is already the chart carousel edge. Removing any such paired index subtracts exactly one win from every retained vertex, regardless of where it is relative to the removed pair or in which shore it lies. Compressing the index order preserves all surviving comparisons j≤i. No cyclic triple is lost because a shore triangle is entirely in one nontrivial SCC, and none is created by deletion. Conversely every vertex of a nontrivial strongly connected tournament lies in a directed triangle: otherwise all in-neighbors beat all out-neighbors and the out-neighbors cannot reach it. Thus deleting either member of a pair in K loses some cyclic triple. This also proves |K|≤3C, since the union of vertices in cyclic triples on the two shores has size at most 3C. Within a tied interval of scores the entire pertinent SCC is either retained or retained anyway as a nontrivial SCC, while a singleton cannot tie across SCC boundaries. Hence the vertex set is independent of tie choice.

The bound on this kernel is sharp: choose C disjoint consecutive triples in the out-shore of a large carousel and apply a [one-defect triangle reversal](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268) on each triple using its separate aligned opposite column. The out-shore now has precisely those C triangle SCCs, and the in-shore remains transitive. The kernel retains exactly 3C paired indices.

For the insertion formula the retained arcs stay as they were and every incident arc of each new pair follows the new rounded chart. Every old vertex gains one win per inserted pair; a new vertex has all carousel incidences so the expanded tournament is regular. No triangle contains two new sites in the same shore, since all are consecutively and identically placed against the old sites there. A triangle with one new site and two old sites must use a backward internal arc whose endpoints straddle the insertion gap. This proves the exact charge. In particular the [same-shore merged window](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) and [opposite-shore joined window](https://github.com/eliottcassidy2000/each-problem/commit/cbc2f32a3f1ff64bd3775f78865975b6a0b28c39) are not contradicted: the two SCC intervals can meet on the common index line.

## Transfer receipt 326–328

- [326/S71d](https://github.com/eliottcassidy2000/math/blob/da258ef75e6ba59a434e46806c111bf254f6b87f/agents/broadcast/MSG-175-from-opus-2026-03-13-opus-2026-03-14-s71d-keys-to.md): two evaluations at 2 and 3 identify the polynomial when the maximum packing number is two. The triangular interpolation determinant is 6, but that does not establish a physical composition rule.
- [327/S71e](https://github.com/eliottcassidy2000/math/blob/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c/agents/broadcast/MSG-196-from-opus-2026-03-14-opus-2026-03-14-s71e-simplex.md): ordered cyclic triangles exactly give the 3^k Hamilton construction by component concatenation, but the purported universal alpha_1=3 gap is not used. The [later exact joint census](https://github.com/eliottcassidy2000/each-problem/commit/64d706fca570b1fe098e70191aafeb31aecaa866) identifies both the mixed core and three ordered triangles.
- [328/S71f](https://github.com/eliottcassidy2000/math/blob/628942df53e72d7ae15e5c37d1f383cb83555a6f/agents/broadcast/MSG-197-from-opus-2026-03-14-opus-2026-03-14-s71f-nesting.md): the 2/3 recurrence and packing-nesting language are recorded as arithmetic/structural perspectives, not a general realizability proof. In particular the orbit generated by multiplying 7 by 3 does not preserve nonrealizability, as the source itself notes at 63.

Three archive lenses: [deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out) separates a removable spectator from a pivotal support; [spread-AP finitization](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md) keeps the genuine geometric anchor when throwing away size; [weak reset charge](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/agents/broadcast/MSG-3162-from-opus-2026-10-05-opus-2026-10-05-s8-excess-rat.md) motivates a tariff for adding one site without forgetting where it crosses. The [rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) is the nearest input: here the transport names literal paired indices, not merely the unrooted type. No Hamilton count or unrestricted edit optimum is asserted.

## Finite check

All 18,480 order-seven regular root instances pass the integer prefix loads, support, 3C bound and induced regularity; 5,040 compress strictly.
```js
function run(n){
 const m=(n-1)/2, E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let checks=0,compressed=0;
 for(let f=0;f<2**E.length;f++){
 const A=Array.from({length:n},()=>new Uint8Array(n)),d=new Uint8Array(n);
 for(let k=0;k<E.length;k++){let [i,j]=E[k];if(!((f>>>k)&1))[i,j]=[j,i];A[i][j]=1;d[i]++}
 if(d.some(x=>x!==m))continue;
 for(let r=0;r<n;r++){
 const O=[],I=[];for(let i=0;i<n;i++)if(i!==r)(A[r][i]?O:I).push(i);
 const sco=(S,u)=>S.reduce((acc,v)=>acc+A[u][v],0);for(const S of [O,I]){const s=S.map(u=>[u,sco(S,u)]);s.sort(([a,b],[c,d])=>d-b||a-c);S.splice(0,m,...s.map(x=>x[0]));}
 const arcs=[],cuts=Array(2*m-1).fill(0),cross=cuts.slice(),Cside=[0,0], keep=new Set;
 for(const [side,S] of [[0,I],[1,O]])for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
 if(A[S[j]][S[i]]){for(let c=2*i+side;c<2*j+side;c++)cuts[c]++;for(let k=i;k<=j;k++)keep.add(k);}
 for(let k=j+1;k<m;k++)Cside[side]+=A[S[i]][S[j]]===A[S[j]][S[k]]&&A[S[j]][S[k]]===A[S[k]][S[i]];
 }
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(A[O[i]][I[j]]!==Number(j<=i)){
 if(!keep.has(i)||!keep.has(j))throw Error("support");
 const x=2*i+1,y=2*j;for(let c=Math.min(x,y);c<Math.max(x,y);c++)cross[c]++;
 }
 if(cuts.some((x,i)=>x!==cross[i])||keep.size>3*(Cside[0]+Cside[1]))throw Error("cut");
 const V=[r];for(const i of keep)V.push(O[i],I[i]);for(const i of V)if(sco(V,i)!==keep.size)throw Error("regular");
 if(keep.size<m)compressed++;checks++;
 }
 }
 return [checks,compressed];
}
console.log(run(7)); // [18480,5040]
```
