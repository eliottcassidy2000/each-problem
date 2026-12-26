# S210 ten-lens atlas: exact topology cost of true vs fake interchange

Source [S210 broadcast](https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5), all 40 lines; actual [gn_unified_lens_s210.py](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/04-computation/gn_unified_lens_s210.py) L1–240 and L245–440, including literal flip_3cycle function and its unrestricted triple loop. S210 repeats S203's mistaken assertion that every triple reversal preserves scores, and the 30-edge spherical analogy. These were already corrected by [true cyclic quotient](https://github.com/eliottcassidy2000/each-problem/commit/f6aec19a034341c3441fb0d9121ed37cadcac403) and [G5 exact planarization](https://github.com/eliottcassidy2000/each-problem/commit/8a24251b0e689c2e2dbd2f9ba88193e641304032). New here: the precise effect on vertex-planarization, chromatic and clique number when enriching the graph with either genuine directed triangle moves or all raw triangle reversals.

Enumerate all 1,024 labeled tournaments modulo the 120 permutations using minimum mask, bit 1 reverses the lexicographically ordered upper arc. R=[0,2,4,5,8,9,10,11,12,40,41,76]. The red-only graph has 30 edges. Genuine directed cycles have three quotient edges and exactly one new edge {12,40}. The fake all-triple graph has 18 blue, eight new. For both enriched graphs the clique number and chromatic number are exactly four (constructive four-coloring plus explicit four-clique). Vertex planarization differs:

| Graph | Edges | Minimum vertices removed for planarity | Number of minimum deletion cards |
|---|---:|---:|---:|
| Single arc |30|2|13 (previous theorem)|
| Single arc + directed cycles |31|2|8|
| Single arc + raw all triples |38|3|17|

Thus the one real interchange link destroys five of the thirteen planar two-deletion cards, while the false blue moves destroy all two-deletion cards. This is an exact difference between the two physical motion models, not a numerical genus analogy.

All planar minimum cards for the true graph: [[4,9],[4,10],[9,10],[8,12],[4,40],[9,40],[10,40],[8,41]]. For the unrestricted triple graph: [[0,4,9],[0,4,12],[0,5,12],[4,8,12],[0,9,12],[8,9,12],[5,10,12],[0,4,40],[0,9,40],[0,12,40],[0,4,41],[4,8,41],[0,9,41],[8,9,41],[0,12,41],[8,12,41],[10,12,41]]. Four-color vectors in R order: true [1,2,0,2,3,0,1,2,2,0,3,0], fake [0,3,1,2,2,1,0,3,3,0,2,0]. Shared four-clique {4,8,10,12}. The counts are from explicit K5/K3,3 branch-set searches using the same exhaustive connected-set logic as the previous single-red proof. No inferred planarity from Euler arithmetic.

## Literal replay
```js
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
let P=perms([0,1,2,3,4]),idx=Array.from({length:5},()=>Array(5));pairs.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);
let permMap=P.map(p=>pairs.map(([i,j])=>[idx[p[i]][p[j]],p[i]>p[j]?1:0])),canon=new Int16Array(1024);
for(let m=0;m<1024;m++){let best=1024;for(let f of permMap){let u=0;for(let k=0;k<10;k++)u|=(((m>>f[k][0])&1)^f[k][1])<<k;best=Math.min(best,u)}canon[m]=best}
let R=[...new Set(canon)].sort((a,b)=>a-b),red=new Set,blue=new Set,allBlue=new Set;
const edge=(x,y)=>x<y?x+','+y:y+','+x;
function A(m,i,j){return i<j?!(m>>idx[i][j]&1):!!(m>>idx[i][j]&1)}
for(let m of R){for(let k=0;k<10;k++){let s=canon[m^(1<<k)];if(m!==s)red.add(edge(m,s))}
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){let s=canon[m^(1<<idx[i][j])^(1<<idx[i][k])^(1<<idx[j][k])];if(m===s)continue;allBlue.add(edge(m,s));if(A(m,i,j)&&A(m,j,k)&&A(m,k,i)||A(m,j,i)&&A(m,k,j)&&A(m,i,k))blue.add(edge(m,s));}}
const E1=[...new Set([...red,...blue])].map(s=>s.split(',').map(Number)),E2=[...new Set([...red,...allBlue])].map(s=>s.split(',').map(Number));
function census(R,E){
let adj=Array(12).fill(0);for(let [u,v]of E){let a=R.indexOf(u),b=R.indexOf(v);adj[a]|=1<<b;adj[b]|=1<<a}
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
function connected(m){let x=m&-m,q=x;while(q){let i=31-Math.clz32(q&-q);q&=q-1;let y=adj[i]&m&~x;x|=y;q|=y}return x===m}
let C=[];for(let m=1;m<4096;m++)if(connected(m)){let b=0;for(let i=0;i<12;i++)if(m>>i&1)b|=adj[i];C.push({m,b:b&~m,k:pc(m)})}C.sort((a,b)=>a.k-b.k||a.m-b.m);
function minor(mask,kind){let n=kind===5?5:6,cand=C.filter(x=>!(x.m&~mask)&&x.k<=pc(mask)-n+1),arr=[];
function rec(depth,U,st){if(depth===n)return arr.slice();if(pc(mask&~U)<n-depth)return null;
for(let i=st;i<cand.length;i++){let q=cand[i];if(q.m&U)continue;let ok=true;if(kind===5){for(let p of arr)if(!(p.b&q.m)){ok=false;break}}else if(depth>=3){for(let j=0;j<3;j++)if(!(arr[j].b&q.m)){ok=false;break}}
if(!ok)continue;arr.push(q);let x=rec(depth+1,U|q.m,(kind===6&&depth===2)?0:i+1);if(x)return x;arr.pop()}return null}return rec(0,0,0)}
let counts=[],planar=[];for(let k=0;k<=4;k++){let p=0,np=0;for(let m=0;m<4096;m++)if(pc(m)===k){let S=4095^m;if(minor(S,5)||minor(S,6))np++;else{p++;planar.push(R.filter((_,i)=>m>>i&1))}}counts.push([k,p,np]);if(p)break}
let clique=0,cliques=[];for(let m=1;m<4096;m++){let k=pc(m);if(k<clique)continue;if(R.every((v,i)=>!(m>>i&1)||((adj[i]&m)===(m^(1<<i))))){if(k>clique){clique=k;cliques=[]}cliques.push(R.filter((_,i)=>m>>i&1))}}
let order=R.map((_,i)=>i).sort((a,b)=>pc(adj[b])-pc(adj[a])),col=Array(12).fill(-1),chrom=0;for(let k=clique;k<=12;k++){function color(j){if(j===12)return true;let v=order[j];for(let i=0;i<k;i++){if(R.some((_,u)=>(adj[v]>>u&1)&&col[u]===i))continue;col[v]=i;if(color(j+1))return true;col[v]=-1}return false}if(color(0)){chrom=k;break}}
return {counts,planar,clique,cliques,chrom,col,degree:adj.map(pc)}
}
const c1=census(R,E1),c2=census(R,E2);if(E1.length!==31||E2.length!==38||c1.clique!==4||c2.clique!==4||c1.chrom!==4||c2.chrom!==4||c1.planar.length!==8||c2.planar.length!==17||c1.counts.at(-1)[0]!==2||c2.counts.at(-1)[0]!==3)throw Error("census");
```
S210's Hamilton hierarchy is a separate statistic, and neither graph is the icosahedral sphere. The earlier regular 24-orientation physical contact polytope and labeled path covariance must be kept on their own carriers. No new global extremal claim.
