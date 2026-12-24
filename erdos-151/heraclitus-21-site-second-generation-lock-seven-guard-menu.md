# Erdős 151: second-generation locks shrink the exact repair menu from thirty to seven

Extend Parmenides's [20-site fixture](https://github.com/eliottcassidy2000/each-problem/blob/ada459ea8d6f62743f25d73543f83358d16d8d24/erdos-151/twenty-site-lock-fixture-passes-pair-price.md) (read in full). It retains all 18 pivotal collar locks and satisfies the local page/link/pair-price caps but has thirty two-edge repairs. **A 21-vertex, 81-edge extension, still satisfying every cap, has only seven two-edge repairs, using five distinct guard edges. All five are initially free.** This is a partial sharpening, not a counterexample to #151 nor a proof of the full Ramsey assumptions.

## Exact two-flip lemma, arbitrary page count

In any bichromatic triangle, the unique minority edge is the only blocked single flip. A set of two simultaneously flipped edges in that triangle is legal iff one is the minority and the other a majority. Suppose every pivotal collar edge is initially locked, and any repair must change at least one collar edge (this holds in the fixture, since all exterior edges are disjoint from the reinserted pair's neighborhood variables). A legal endpoint repair of exactly two flips must change a locked collar edge e and some guard g.

Every initial lock triangle of e must contain g, or else e becomes a monochromatic triangle when flipped. Two distinct literal triangles containing e share no other edge, so e must have *exactly one* lock triangle; g is one of its two majority edges. Furthermore g cannot be initially locked. If g is the minority of some other triangle, that triangle would have to contain e for both flips to repair it. Two distinct edges belong together in at most one triangle, namely e's lock triangle, where g is not minority. Contradiction. Thus the guard is an initially free single flip and after it the target e is free. Conversely any such pair is a legal monotone two-flip change of the deletion coloring; separately check menu compatibility on the reinserted pair. This gives the exact object-level two-step test without searching arbitrary edge pairs. It remains valid for page four, beyond the read-twice dual theorem.

## New literal fixture

Keep all edges and colors of Parmenides’s 20-site fixture. Add these old-vertex edges in the indicated order (red=1):
```
[10,19,0],[9,19,0],[14,17,1],[13,16,0],
[1,16,0],[7,18,1],[15,17,0],[13,18,1],
[6,18,0],[8,18,1],[8,15,1],[15,16,1]
```
Then add vertex 20 adjacent only to 0,17,9,14,19 with colors 1,1,0,0,1 respectively. No new edges touch u=11 or v=12.

Direct independent subset enumeration: 21 vertices, 81 edges, 65 triangles (43 in deletion), maximum degree 9; max pages 4, max triangle-supported link independence 4, max paired price 8, no K4, no monochromatic old triangle. All 18 collar edges still blocked; three have two initial blockers and fifteen have one (verify list below). Exact residual two-edge test gives seven pairs, with number of legal reinsertion spoke colorings:
```
target  guard    count    first mask
0,5     5,18       4       13613
2,4     2,16       1       13655
2,4     4,16       1       13655
3,4     3,17       1       19291
1,7     7,14       2       46162
2,8     2,16      13        5971
3,7     3,17      10        3923
```
The bit order for masks is u's W0..3,4,5,6; v's W0..3,7,8,9,10; uv last. The five named guards are 5,18; 2,16; 4,16; 3,17; 7,14. Thus every valid two-step repair must begin at one of these five. Pair choices 2,16 and 3,17 each pay two physical targets. First-generation lock coverage alone misses this sharing.

An exhaustive *restricted* check at the new fixture: one fresh vertex joined to both endpoints of one of the remaining guards or targets with opposite edge color, and up to three other old sites excluding u,v, with arbitrary incident colors, yields no improvement of the seven-pair menu under the caps (66,209 generated panels, including possible duplicates). This does not rule out a new vertex of larger degree, multiple new vertices, or nonmonotone host changes. A beam search among additions was used only to FIND the above fixture, not to prove a lower bound across fixtures.

## Replay independent of search

```js
const F=[[4,5,0],[5,6,1],[0,5,1],[1,5,0],[2,4,1],[2,6,0],[3,4,1],[3,6,0],[7,8,0],[9,10,1],[0,7,1],[0,9,1],[1,7,0],[1,9,0],[2,8,1],[2,9,0],[3,7,1],[3,10,0]];
const E=[...F],locks=[[0,[1,2,6,9]],[0,[1,4,5,7,8]],[0,[3,6,10]],[1,[2,4,8]],[1,[0,3,4,7]],[1,[0,5,9,10]],[1,[5,6]]];
for(let i=0;i<7;i++)for(let v of locks[i][1])E.push([v,13+i,1-locks[i][0]]);
for(let [a,b] of [[14,19],[15,19],[13,17],[13,19],[14,16]])E.push([a,b,a===13&&b===17?1:0]);
const W=[0,1,2,3];for(let i of [...W,4,5,6])E.push([i,11,-1]);for(let i of [...W,7,8,9,10])E.push([i,12,-1]);E.push([11,12,-1]);
E.push(...[[10,19,0],[9,19,0],[14,17,1],[13,16,0],[1,16,0],[7,18,1],[15,17,0],[13,18,1],[6,18,0],[8,18,1],[8,15,1],[15,16,1],[0,20,1],[17,20,1],[9,20,0],[14,20,0],[19,20,1]]);
const N=21,a=Array.from({length:N},()=>Array(N).fill(-2)),key=(i,j)=>[Math.min(i,j),Math.max(i,j)].join(","),L=new Map(E.filter(e=>e[2]>=0).map(([i,j])=>[key(i,j),[]]));
for(let [i,j,c] of E)a[i][j]=a[j][i]=c;
let supports=Array.from({length:N},()=>new Set()),q=new Map(),tri=[],old=0;
for(let [i,j] of E){let C=Array.from({length:N},(_,k)=>k).filter(k=>a[i][k]>=-1&&a[j][k]>=-1);q.set(key(i,j),C);if(C.length){supports[i].add(j);supports[j].add(i)}if(C.some((k,t)=>C.slice(t+1).some(l=>a[k][l]>=-1)))throw Error("K4");for(let k of C)if(i<j&&j<k){let t=[[i,j],[i,k],[j,k]];tri.push(t);let cs=t.map(([x,y])=>a[x][y]);if(cs.every(c=>c>=0)){old++;let z=cs.findIndex(x=>cs.filter(y=>x===y).length===1);if(z<0)throw Error("mono");L.get(key(...t[z])).push([i,j,k]);}}}
function alpha(V){let best=0;for(let m=0;m<1<<V.length;m++){let s=V.filter((_,i)=>m>>i&1);if(s.length>best&&s.every((i,x)=>s.slice(x+1).every(j=>a[i][j]<-1)))best=s.length}return best;}
let maxA=Math.max(...supports.map(s=>alpha([...s]))),maxQ=Math.max(...[...q.values()].map(c=>c.length)),maxP=0;
for(let [i,j] of E){let C=q.get(key(i,j));if(C.length)maxP=Math.max(maxP,C.length+alpha([...supports[i]].filter(x=>x!==j&&!C.includes(x)))+alpha([...supports[j]].filter(x=>x!==i&&!C.includes(x))))}
if(E.length!==81||tri.length!==65||old!==43||maxA!==4||maxQ!==4||maxP!==8)throw Error("caps");
let U=E.filter(x=>x[2]===-1),I=new Map(U.map(([i,j],k)=>[key(i,j),k])),obs=[];
for(let [i,j] of F){let t=L.get(key(i,j));if(!t.length)throw Error("unlocked");if(t.length!==1)continue;let k=t[0].find(x=>x!==i&&x!==j);for(let g of [key(i,k),key(j,k)])if(L.get(g).length===0){let flip=new Set([key(i,j),g]),feasible=0,first=null;for(let m=0;m<1<<U.length;m++){let ok=true;for(let t of tri){let v=t.map(([i,j])=>{let k=key(i,j);return I.has(k)?(m>>I.get(k))&1:a[i][j]^Number(flip.has(k))});if(v[0]===v[1]&&v[1]===v[2]){ok=false;break}}if(ok){feasible++;if(first===null)first=m}}obs.push([key(i,j),g,feasible,first]);}}
if(JSON.stringify(obs)!==JSON.stringify([["0,5","5,18",4,13613],["2,4","2,16",1,13655],["2,4","4,16",1,13655],["3,4","3,17",1,19291],["1,7","7,14",2,46162],["2,8","2,16",13,5971],["3,7","3,17",10,3923]]))throw Error("repair menu");
```

## Archive connections

[Page-two monotone geodesic criterion](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/research/erdos151-read-twice-monotone-geodesic-exact-locked-cycle-criterion.md): preserve initial blocking data, but this two-step lemma is valid at arbitrary page count. [Weil 248-gap joint hot drops](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/research/weil_gilbreath_248_guard_joint_hot_drop_exact_two_marks.md): inclusion-minimal two-site effects may evade every one-site probe; here the whole minimal two-step menu is literal. [Rank-four line/rainbow conditional deletion collision](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/05-knowledge/results/slack_seminar_rank_four_collision_color_line_cubic_repair_20261210.md): first-root grouping, not flat total, detects continuation ownership. The exact guard allocation is the new obstruction register. In parallel [Erdős's deficient Farey decoy result](https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244) distinguishes a visible pivot from a true local repair; same structural requirement, different physical carrier.

Next test: extinguish all five guard menus at once, possibly with several new sites rather than one. Even doing so would only defeat the two-flip test and leave longer repairs open.
