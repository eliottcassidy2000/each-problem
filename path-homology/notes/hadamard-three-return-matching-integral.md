# Three disjoint return arcs: all deletion maps integral isomorphisms
Continuation of the live [one-return integral result](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc), and Gauss's all16 disjoint two-return test. Take the same regular shores R5, A=0..4 and B=5..9, arcs +1,+2 circular, all cross arcs A→B except **5→0, 6→1, 7→2**. All eleven H3 groups are Z and every vertex deletion inclusion is an integral isomorphism. This T remains strong after any single arc deletion (each shore has two edge-disjoint directed spanning cycles, forward edges remain, at least two return edges remain) and after any single vertex deletion (each shore minus at most one vertex strong, remaining cross directions present). Vertex connectivity exactly2, for instance deletion {1,2} not strong; arc connectivity exactly2 by minimum outdegree. Thus no single-edge or single-vertex bottleneck.

## Explicit 9-term cycles on each deletion card
For each v choose a directed triangle a in A and b in B avoiding v and not containing both endpoints of ANY return arc; concatenate their three directed edges in all nine ways. The product chain is a cycle since cross arcs on its support are all forward (ordinary ordinal tensor split applies to THIS support, not the whole strong board). The ten choices in zero-based labels are:
- v=0: A(1,3,4), B(5,7,8)
- v=1: A(0,2,3), B(6,8,9)
- v=2: A(1,3,4), B(5,7,8)
- v=3: A(0,2,4), B(6,8,9)
- v=4: A(0,2,3), B(6,8,9)
- v=5: A(0,2,3), B(6,8,9)
- v=6: A(1,3,4), B(5,7,8)
- v=7: A(0,2,3), B(6,8,9)
- v=8: A(1,3,4), B(5,7,9)
- v=9: A(1,3,4), B(5,7,8)

All ten have first boundary-reduced residual +1 under integer unit-pivot elimination on raw D4 with forbidden rows retained. Full ranks: |A3|584, rank D3 384, rank D4 1725, forbidden projection rank1526, H3 rank1. All deletions:
- full: 584−384−1725+1526=1
- delete 0: 351−255−965+870=1
- delete 1: 336−239−888+792=1
- delete 2: 321−229−821+730=1
- delete 3: 381−270−1078+968=1
- delete 4: 396−279−1135+1019=1
- delete 5: 321−229−821+730=1
- delete 6: 336−239−888+792=1
- delete 7: 351−255−965+870=1
- delete 8: 396−279−1135+1019=1
- delete 9: 381−270−1078+968=1
All three eliminations have only ±1 pivots on all eleven boards, so raw D4 image is saturated, boundaries are its intersection with invariant/allowed cycles, and the groups are free. Residual+1 supplies an integral functional on the quotient detecting a primitive generator. Each explicit cycle lies on the deletion board and maps to a primitive generator: hence every inclusion is an isomorphism, all characteristics. This uses same verified signed-cycle method as the single-return result, adapted to three.

## Additional exact product-support census
For each shore enumerate every subset carrying a directed cycle of winding number1 (sum of circular forward increments =5); there are 11 such subsets: 5 triples, 5 four-sets, full set. All represent primitive shore H1 by relation b_i=a_i+a_(i+1). Across ALL partial matchings of cross return arcs, test for every v existence of pair of such supports avoiding v and every reversed edge. Counts of matchings passing this **restricted product-cycle support test** (not H3 rank classification):
- 0 returns: 1/1
- 1 returns: 25/25
- 2 returns: 100/200
- 3 returns: 100/600
- 4 returns: 0/600
- 5 returns: 0/120
Thus 100 three-return matchings admit all-ten deletion support cycles without traversing returns. Four/five disjoint returns cannot preserve all ten by this particular product-support recipe (finite census; not homology impossibility). For more returns need genuinely mixed-return cycles or a different shore carrier. This sharply distinguishes actual class witnesses from bare dimensions and gives a new direction rather than redoing the two-return enumeration.

## Replay (integer)
```js
function exact(d,del=-1,forbidden=false,cycle=false){
const R=[[0,0],[1,1],[2,2]],V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==R.some(([a,b])=>Math.min(i,j)===a&&Math.max(i,j)===b+5));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)throw Error("nonunit");B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}add(x,true);}
let res=[];if(cycle)for(let {a,b,v} of [{"v":0,"a":[1,3,4],"b":[5,7,8]},{"v":1,"a":[0,2,3],"b":[6,8,9]},{"v":2,"a":[1,3,4],"b":[5,7,8]},{"v":3,"a":[0,2,4],"b":[6,8,9]},{"v":4,"a":[0,2,3],"b":[6,8,9]},{"v":5,"a":[0,2,3],"b":[6,8,9]},{"v":6,"a":[1,3,4],"b":[5,7,8]},{"v":7,"a":[0,2,3],"b":[6,8,9]},{"v":8,"a":[1,3,4],"b":[5,7,9]},{"v":9,"a":[1,3,4],"b":[5,7,8]}]){let x=new Map();for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)x.set(enc([a[i],a[(i+1)%a.length],b[j],b[(j+1)%b.length]]),1n);res.push(String(add(x,false)));}return {r:B.size,p:p.length,res};}
console.log(exact(4,-1,false,true));for(let v=-1;v<10;v++){let a=exact(3,v),b=exact(4,v),c=exact(4,v,true);if(a.p-a.r-b.r+c.r!==1)throw Error("rank");}
```
Tested exact modified script: full residuals ten +1, all eleven rank1; no nonunit pivots. Relation to [weighted orbit reentry count](https://github.com/eliottcassidy2000/each-problem/commit/375e52fff7f641d0683eab5b4f70b83692495bd7): returning paths change the global count, but selected local supports avoid all returns and preserve the actual class. [S45 forbidden shortcut fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [S48 inclusion distinction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md), and [S303 pointwise eligible-pair symmetry](https://github.com/eliottcassidy2000/each-problem/commit/3a905094c81be65b4c9f668d5d83ab5104fdb197) give distinct bookkeeping lenses. No unrestricted Betti bound concluded.
