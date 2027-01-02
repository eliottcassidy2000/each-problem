# S58: exact maximal independence-polynomial repair for bridge-joined Kuratowski blocks

Actual [S58 reflection](https://github.com/eliottcassidy2000/math/commit/f0a387b1f3b69e649af97888634ef82e762a7765) compares additive vertex/edge mediants and multiplicative independence evaluation under disjoint union. The [exact Kuratowski lattice tariff](https://github.com/eliottcassidy2000/each-problem/commit/a3169c63832b8510159df9cec66a698f53fa17aa) already gives the connected density-7/4 minimum 2 K5 + 7 K3,3 joined by eight bridges. We now give a sharp independence-polynomial tariff for ALL choices of bridge tree and attachment ports, at fixed block counts.

Let I(G,2)=sum over independent subsets S of 2^|S|. Take m copies of K5 and n copies of K3,3, m+n>=1; connect the blocks by a tree of bridges, no extra vertices, arbitrary choice of each bridge endpoint in its block. Then the largest possible I(G,2) is exactly
```
9*11^(m-1)*53^n + 2*9^(m-1)*35^n       (m>=1)
35*53^(n-1) + 18*35^(n-1)                (m=0,n>=1).
```
It is attained by a **star of blocks**, centered at a K5 if any are present, with all incident bridges on a single marked vertex of every block. The geometry of bridge attachments is not determined by density. In particular the least connected density-7/4 realization (52 vertices,91 edges) has maximal I=117454510187613, whereas moving just one K3,3 leaf's port to a second vertex of the central K5 gives I=109273021243029, with identical (v,e). This is an independence-polynomial computation for these actual graph obstructions, NOT an assertion that these graphs are realizable as tournament odd-cycle conflict graphs or a Hamilton extremal theorem.

## 1. Port consolidation is monotone

Fix one block B. Removing B separates the other blocks into independent rooted subtrees, one per incident bridge. For such a subtree let Z_i be its full partition function and U_i the partition function with its bridge endpoint forbidden. Its contribution conditional on whether the corresponding vertex in B is occupied is Z_i or U_i, respectively. Divide by prod_i Z_i and set r_i=U_i/Z_i in [0,1]. If several bridges attach to vertex v, write a_v=prod r_i over those ports, with empty product 1.

For K5 its normalized partition function is 1+2 sum_v a_v. Merging two nonempty port groups with products a,b into one vertex replaces (a,b) by (ab,1), and changes the sum by (1-a)(1-b)>=0. Repeat.

For K3,3 the normalized partition function is
```
prod_{v in first shore}(1+2a_v) + prod_{v in second shore}(1+2a_v) - 1.
```
Within either shore consolidation is again monotone, since
3(1+2ab)-(1+2a)(1+2b)=2(1-a)(1-b)>=0.
After each shore has at most one used port, the same move across shores increases the expression by 18(1-a)(1-b)>=0. So all incident ports can be put on one vertex of the block without decreasing the full partition function. This argument is valid with arbitrary subtree messages and therefore can be repeated block by block without breaking its inequalities. It extends to equal-sized complete bipartite blocks by replacing the factor 9 accordingly.

## 2. Weighted tree star theorem

After consolidation, each block has an unoccupied and an occupied marked-port weight U_B,O_B. For K5 these are (9,2), for K3,3 they are (35,18). The entire bridged graph now has
```
I(G,2)=prod_B U_B * sum_{J independent in block tree} prod_{B in J} lambda_B,
lambda_B=O_B/U_B.
```
More generally, a tree with arbitrary prescribed nonnegative vertex activities maximizes the weighted independence sum at a star centered at a least-activity vertex.

To prove it, fix an edge uv with lambda_u<=lambda_v. Deleting it separates incident branches. Normalize by the full partition function of every branch, and let a,b be the respective products of child unoccupied fractions, in [0,1]. The edge's normalized contribution before moving any branches is 1+lambda_u*a+lambda_v*b (the two endpoints cannot both be occupied). Now move all branches incident to v other than u to u, leaving v a leaf. The normalized contribution becomes 1+lambda_u*a*b+lambda_v; difference
```
(1-b)(lambda_v-lambda_u*a)>=0.
```
Choose a globally least-activity vertex u and repeatedly apply this move to a neighboring nonleaf v; the distance sum to u decreases and the result is the star. This proves the maximum without assuming independence of different bridge endpoint conditions. Since 2/9<18/35, a K5 is the optimal hub when present. In the star the hub is either unoccupied (all leaves free) or occupied (every leaf port forbidden). Substituting the two block weights yields the displayed formula.

For m=2,n=7 the original disjoint product is 11²*53⁷=142140047920277. The maximum with bridges is 9*11*53⁷+18*35⁷=117454510187613. Moving one K3,3 bridge to a different vertex of the central K5 loses exactly 36*(11*53⁶-9*35⁶)=8181488944584. Same block tree, same additive density and counts, different marked polynomial value.

## 3. Replay

The weighted tree maximum was checked over all labelled trees through 7 blocks for every possible type count m,n, using the Prüfer decoder and exact BigInt branch DP: 144,373 values. For trees through five blocks, 2,535 distinct deterministic port assignments were tested against the concentrated value by exact independent-set filtering inside each block. No larger value found. The proof is all sizes and all assignments.

```js
const total=s=>s===0?11n:53n,occ=s=>s===0?2n:18n,un=s=>total(s)-occ(s),pow=(x,n)=>x**BigInt(n);
function prufer(k,code){let seq=[];for(let i=0;i<k-2;i++){seq.push(code%k);code=Math.floor(code/k)}let deg=Array(k).fill(1);for(let x of seq)deg[x]++;let E=[];for(let x of seq){let y=deg.findIndex(z=>z===1);E.push([x,y]);deg[x]--;deg[y]--}E.push(deg.map((d,i)=>d===1?i:-1).filter(x=>x>=0));return E}
function treeZ(type,E){let k=type.length,adj=Array.from({length:k},()=>[]);for(let [i,j] of E){adj[i].push(j);adj[j].push(i)}function go(i,p){let a=un(type[i]),b=occ(type[i]);for(let j of adj[i])if(j!==p){let [x,y]=go(j,i);a*=x+y;b*=x}return[a,b]}let [a,b]=go(0,-1);return a+b}
function starZ(m,n){return m?9n*pow(11n,m-1)*pow(53n,n)+2n*pow(9n,m-1)*pow(35n,n):35n*pow(53n,n-1)+18n*pow(35n,n-1)}
function portsZ(type,E,seed){let adj=Array.from({length:type.length},()=>[]);const size=i=>type[i]===0?5:6;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}for(let [i,j] of E){let a=rnd(size(i)),b=rnd(size(j));adj[i].push([j,a,b]);adj[j].push([i,b,a])}
function go(i,p,parentPort){let child=adj[i].filter(e=>e[0]!==p).map(([j,a,b])=>[a,...go(j,i,b)]);let out=[0n,0n];let sizeI=size(i);for(let mask=0;mask<(1<<sizeI);mask++){let ok=type[i]===0?!(mask&(mask-1)):!((mask&7)&&(mask&56));if(!ok)continue;let c=0;for(let j=0;j<sizeI;j++)c+=(mask>>j)&1;let w=2n**BigInt(c);for(let [a,z,o] of child)w*=mask>>a&1?z:z+o;out[parentPort>=0&&mask>>parentPort&1?1:0]+=w}return out}return go(0,-1,-1).reduce((a,b)=>a+b,0n)}
let trees=0,port=0;for(let k=2;k<=7;k++)for(let m=0;m<=k;m++){let type=Array.from({length:k},(_,i)=>i<m?0:1),target=starZ(m,k-m),best=0n;for(let code=0;code<k**(k-2);code++){let E=prufer(k,code),z=treeZ(type,E);if(z>target)throw Error("star bound");if(z>best)best=z;trees++;if(k<=5){for(let s=0;s<3;s++){if(portsZ(type,E,3*code+s+1)>z)throw Error("compression");port++}}}if(best!==target)throw Error("max")}
if(trees!==144373||port!==2535||starZ(2,7)!==117454510187613n)throw Error("census");
```
The marked bridge register replaces mere multiplication once disconnected atoms become connected. This is an exact quantitative correction to the S58 thematic duality, not a primality or LRC proof.
