# The matching prism has exactly 48 actual precolor failures and a one-edge repair

In the [first degree-eight cobipartite-link exception](https://github.com/eliottcassidy2000/each-problem/commit/6f13056adb5f93fdbe32d446b75908b3cda2a818), let the removed vertex x see two K4 shores A,B and just the four matching edges a_i b_i across them. The earlier universal test required new marks in all maximal cliques through x. If we demand only that every maximal clique be hit by **some** mark, allowing the existing boundary marks to count, the exact failure set is 48 labeled boundary masks. In every one, all four matching edges are unmarked. **Any one legal addition of a matching mark repairs the obstruction** and preserves all earlier coverage. This gives an exterior owner condition for when all four possible additions can fail.

## Exact classification
With at most three unmarked matching edges and with an old mark in each shore, only the unmarked matching triangles need any new mark. For three such labels, their A-sites contain an unmarked pair (the marked graph has no triangle), so choose that pair and the remaining B-site as x-neighbors in the marked graph. For one or two labels choose at most one from each shore. There are no marked matching edges between distinct chosen labels. If only one shore has no old mark, choose all needed endpoints on that unmarked shore, and put a mark there even if there were no needed labels. If both shores have no old mark, one can choose opposite shores on distinct labels, include every unmarked label, and never choose both ends of a marked matching edge. This proves extension whenever some matching mark is present, and also when a shore is entirely unmarked.

It remains that both shores contain marks and all matching edges are unmarked. Each label must now be represented, and choosing exactly one endpoint per label suffices whenever any solution exists. Write E_A,E_B for the marked internal graphs on the four labels. A solution choosing three or four from one shore exists if that shore has an independent triple; a two-plus-two solution exists precisely if some pair I is absent in E_A and its complementary pair absent in E_B. Thus failure is equivalent to alpha(E_A),alpha(E_B)≤2 and E_A union bar(E_B) equal to all six pairs, where bar applies the label complement to each pair. Each shore graph then is one of 2K2, P4, C4. The complete count by ordered shore types is:
```
C4,2K2: 3     2K2,C4: 3
P4,P4: 12
C4,P4: 12     P4,C4: 12
C4,C4: 6
```
Indeed C4's missing two edges form a matching fixed by bar; a marked P4 is contained in exactly one C4. In the P4/P4 case the second set is bar of the complement of the first, a P4 again. There are three matchings and twelve paths on a labeled four-set.

## Physical old-selector repair
Adding a matching edge can meet an old marked triangle only at an exterior common neighbor with both legs already marked: the matching edge has no common neighbor in L. Say such a vertex owns that index. An owner of two indices requires the pair to be unmarked on both shores. In 36 of the 48 failure masks no jointly unmarked pair exists: at least one shore is a C4, and its missing matching must be present on the other shore. In the remaining 12 P4/P4 masks there is exactly one jointly unmarked pair (for E_A={01,12,23} it is 03). Therefore if **all four** additions are blocked, at least **four distinct exterior owners** are required in those 36 masks, and at least **three** in the other 12. Either demand is attainable as a boundary configuration: add an exterior vertex with marked legs to both matched pairs for the one allowed shared pair, and private degree-two exterior vertices for the others; or use one private vertex per index. For the four-private construction the old marks already meet every old maximal clique. Deleting one leg of a private ear keeps its old triangle hit and unlocks the corresponding matching mark, an exact remove-one/add-one repair. Without a private or otherwise redundant leg, the owner count does not assert a switching theorem. No unrestricted #151 consequence follows.

## Independent census
```js
const prism=function prism(){
const edges=[];for(let s of [0,4])for(let i=s;i<s+4;i++)for(let j=i+1;j<s+4;j++)edges.push([i,j]);for(let i=0;i<4;i++)edges.push([i,i+4]);
const cl=[15,240,17,34,68,136]; const ce=m=>edges.reduce((a,[x,y],i)=>a|(((m>>x&1)&&(m>>y&1))<<i),0), e=Array.from({length:256},(_,i)=>ce(i));
const ct=Array.from({length:256},(_,i)=>i).filter(i=>i.toString(2).replaceAll("0","").length===3).map(i=>e[i]).filter(i=>i.toString(2).replaceAll("0","").length===3);
let bad=[[],[]], n=0 , max=[0,0], fix=[{},{}];
for(let q=0;q<65536;q++){if(ct.some(t=>(t&q)===t))continue;n++;for(let mode=0;mode<2;mode++){const c=mode===0?cl.filter(m=>!(e[m]&q)):cl;if(!e.some((a,i)=>!(a&q)&&c.every(m=>m&i)))bad[mode].push(q);}}
for(let i=0;i<2;i++){const set=new Set(bad[i]);for(const b of bad[i]){const v=[];for(let j=0;j<16;j++){const t=b^(1<<j);if(!set.has(t)&&!ct.some(u=>(u&t)===u))v.push(j);}max[i]=Math.max(max[i],b>>12);fix[i][v.length]=(fix[i][v.length]??0)+1;}}
return {edges,n,bad,max,fix};};
const r=prism();
if(r.n!==26896||r.bad[0].length!==48||r.bad[1].length!==768||r.max[0]!==0) throw Error("census");
```
The first test accepts existing old marks toward coverage; the second, stricter test requires new marks in all the apex cliques.
