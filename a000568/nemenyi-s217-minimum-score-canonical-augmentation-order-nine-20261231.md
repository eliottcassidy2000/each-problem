# S217: full independent order-nine tournament metagraph census without nauty

The historic [S217 output](https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf) reports 191,536 unlabelled tournaments, 3,380,751 simple flip-graph edges, and 44,447 classes admitting self-neutral flips after a roughly 17,982-second historical run. This independent exact implementation reproduces all three, dispensing with Hamilton-path and triangle-count hashes, nauty, and the full labelled cube. In this run generation took about 3.6s and checking every directed flip took about 72s; comparison of elapsed historical/current times is not a controlled hardware benchmark.

## Why the algorithm is complete

**Minimum-score rooted augmentation.** Given representatives of all n-1 site tournaments, add one new site with an arbitrary binary contact vector, but retain it only if its outdegree is weakly minimum in the resulting board. Every n-site tournament has a minimum-score site, whose deletion is some previous representative up to isomorphism; extending that representative by the transported vector restores the tournament. This filters only candidate constructions, never target isomorphism classes. At n=9 just 316,153 of the 6,880*256 possible augmentations survive (factor 5.57 reduction), yielding the exact 191,536 types.

**Exact color refinement plus individualization.** Initially group by outdegree in increasing order. Split each color class by the vector of actual out-neighbor counts in the current ordered color classes, sorting those vectors lexicographically. Iterate until discrete or stable. This procedure commutes with isomorphisms, including all ties. If nondiscrete, choose the first nonsingleton class and individualize each of its members in separate branches; recurse and take the minimum lex adjacency encoding over branches. By induction on the remaining unsplit partition, isomorphic boards give the same key. Conversely every returned adjacency encoding is realized by a literal vertex ordering, so equal keys imply isomorphism. No unproved strength of color refinement is assumed.

**Simple graph count.** For every representative reverse each of its physical arcs independently and canonicalize the result. Deduplicate neighbor IDs, remove the original ID (if present), sum distinct neighbor counts and divide by two. This uses all 191,536*36=6,895,296 flipped boards with zero missing IDs. It is independent of the S211 second-moment formula.

## Exact new census

| n | classes | minscore candidates |
|---:|---:|---:|
|2|1|1|
|3|2|2|
|4|4|7|
|5|12|19|
|6|56|106|
|7|456|821|
|8|6880|11592|
|9|191536|316153|

At n=8: edges 91,161; 2,279 classes with a loop; 3,160 physical flips to own class across one representative per type. At n=9: edges 3,380,751; classes with a loop 44,447; physical self-target flips on one representative per type 54,928 (not marked-dart orbit counts). The exact directed simple degree sum is 6,761,502. Thus using the independent archived Burnside T_9=6,847,200, the gap G_9 is 85,698. This supports the archived S217 edge count and distinguishes it from the incorrect second-moment extrapolation.

Histogram of simple degrees 0..36:
```
0, 0, 1, 2, 4, 2, 11, 2, 6, 5, 10, 54, 98, 58, 94, 1, 0, 5, 54, 83, 307, 1143, 1259, 0, 0, 2, 2, 0, 3, 26, 75, 194, 654, 2454, 12448, 46725, 125754
```
In particular 125,754 classes have full simple degree 36 (65.6555%), and the median is 36. The squared degree sum is 239,564,692, exact class-uniform variance (239564692*191536-6761502^2)/191536^2 = 4.56177756.... Raw physical self-target flips and SL are different invariants, as explained in S211; do not infer one from the other.

## Reproducible JavaScript

Only numbers up to 2^36 are used for adjacency keys, all exactly represented. Row bitsets fit nine bits. No 32-bit operations are used on complete adjacency keys. The base-10 color signatures have at most nine digits with each count <10, so there are no hash collisions in the split test. Full code:
```javascript

const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}

let keys=[0];
for(let n=2;n<=9;n++){
    const {keys:next,attempts}=grow(keys,n);
    keys=next;
    console.log(n,keys.length,attempts);
    if(n===8 || n===9){
        const result=edges(keys,n);
        console.log(result,result.sum/2);
    }
}
```

## Cross-index

[The full-tiling thickness source](https://github.com/eliottcassidy2000/math/commit/c2ed46e1165710625b9c1c8caf9954b5fc5eb7b2) keeps fibers before simplifying adjacency; [S205 score transition](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3) separates the score observer from complete identification; [S209's marked deletion observer](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc) motivates actual rooted reconstruction rather than anonymous invariants. Analogous to the finite-chart compression in [Riemann's reachable Cartier register](https://github.com/eliottcassidy2000/each-problem/commit/af45f6ea473a0de1a7d049ccc862ea1feaa3e64b), the reachable exact chart is much smaller than the ambient cube. No all-order edge formula, Hamilton extremal theorem, or Chan-Pak result follows.
