# Rank-critical witness support as a balanced gain graph

Source [Opus S51b](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) refutes projecting the critical triangle to its three internal edges: mixed transitive faces span that very projection. We retain the full normalized cocycle but ask for the smallest support after an integral gauge change.

For T' obtained by the rank-critical reversal in [S51](https://github.com/eliottcassidy2000/each-problem/commit/4cd453d23e9b1e01bf42d3bbfb5e571b45179fc7), let g be the normalized H¹ generator, represented by an antisymmetric integral edge cochain. It evaluates +1 on the directed live cyclic triangles and zero on every dead cyclic or transitive triangle ([integral triangle-component presentation](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md)). Fix root r and take g_ri=0, g_ij equal to signed evaluation on the formal triangle r,i,j. Triangulating every cycle via r proves this is an integral representative.

Every representative is g_ij+p_j−p_i for integral vertex potentials p. For a set E0 of edges on which the witness should vanish, this is possible exactly when each undirected cycle in E0 has signed g-sum zero: assign potentials by integrating along a spanning forest, then check each omitted forest edge. Therefore the minimal number of nonzero coordinates is exactly the smallest number of edges removed from the complete gain graph to leave a balanced graph. This is a full graph condition, stronger than just hitting the live directed triangles.

An optimum zero-support graph can be taken connected: if disconnected, change one component's common potential to satisfy a cross-component edge, preserving every existing zero. So an optimum potential can be found by integrating along a spanning tree, or by enumerating removed edges and checking balance with a linear-time DFS. This also shows the integer and real minima coincide: any consistent real equations with integer gains have an integer solution on each component.

## New finite result
For all 4320 labeled six-site three-bad-vertex cases, **the exact minimum support of the normalized witness is three edges**, not necessarily the three bad edges (the latter is impossible when mixed projections span all three). Exhaustive search over deleted edge sets of sizes 0,1,2,3, using the gain consistency test, certifies sharpness. The archive's full dense SVD witness is thus gauge-dependent.

Replay:
```js
const board=(n,b)=>{let a=Array.from({length:n},()=>Array(n).fill(0)),i=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){a[x][y]=(b>>i++)&1;a[y][x]=1-a[x][y]}return a};
const H1=(g,omit=-1)=>{let n=g.length,ids=Array.from({length:n},(_,i)=>i).filter(i=>i!==omit),T=[],edges=new Map(),bad=[];for(let i of ids)for(let j of ids)if(i<j)for(let k of ids)if(j<k){if(g[i][j]&&g[j][k]&&g[k][i]||g[j][i]&&g[k][j]&&g[i][k]){let r=T.length;T.push([i,j,k]);for(let p of [i*n+j,i*n+k,j*n+k]){if(!edges.has(p))edges.set(p,[]);edges.get(p).push(r)}bad.push(ids.some(x=>x!==i&&x!==j&&x!==k&&g[x][i]===g[x][j]&&g[x][j]===g[x][k]))}}let parent=T.map((_,i)=>i),root=i=>{while(parent[i]!==i)i=parent[i];return i};for(let e of edges.values())for(let i of e)parent[root(i)]=root(e[0]);let dead=new Set(bad.flatMap((x,i)=>x?[root(i)]:[]));return +T.some((_,i)=>!dead.has(root(i)))};
const liveTri=function liveTri(g){let n=g.length,tri=[],edges=new Map(),dead=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(!(g[i][j]&&g[j][k]&&g[k][i]||g[j][i]&&g[k][j]&&g[i][k]))continue;let r=tri.length;tri.push([i,j,k]);for(let p of [i*n+j,i*n+k,j*n+k]){if(!edges.has(p))edges.set(p,[]);edges.get(p).push(r)}dead.push(g.some((_,x)=>x!==i&&x!==j&&x!==k&&g[x][i]===g[x][j]&&g[x][j]===g[x][k]))}let par=tri.map((_,i)=>i),root=i=>{while(par[i]!==i)i=par[i];return i};for(let e of edges.values())for(let i of e)par[root(i)]=root(e[0]);let D=new Set(dead.flatMap((v,i)=>v?[root(i)]:[]));return tri.filter((_,i)=>!D.has(root(i)))};
const gauge=(g,r=0)=>{let n=g.length,L=new Set(liveTri(g).map(x=>x.join(",")));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===r||j===r||i===j?0:L.has([r,i,j].sort((a,b)=>a-b).join(","))?(g[r][i]&&g[i][j]&&g[j][r]?1:-1):0))};
const minCover=z=>{let n=z.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let cnt=E.length,edges=Array.from({length:n},()=>[]);for(let e=0;e<cnt;e++){let [i,j]=E[e];edges[i].push([j,e]);edges[j].push([i,e])};function ok(mask){let p=Array(n).fill(null);for(let r=0;r<n;r++)if(p[r]===null){let q=[r];p[r]=0;for(let i of q)for(let [j,e] of edges[i])if(!(mask>>e&1)){let t=p[i]-z[i][j];if(p[j]===null){p[j]=t;q.push(j)}else if(p[j]!==t)return false}}return true}for(let k=0;k<=cnt;k++){let hit=null;function rec(i,j,m){if(!j){if(ok(m)){hit=m;return true}return false}for(let e=i;e<=cnt-j;e++)if(rec(e+1,j-1,m|1<<e))return true;return false}if(rec(0,k,0))return {k,hit}}};
let count=0;
for(let b=0;b<32768;b++){
 let g=board(6,b);if(H1(g))continue;
 let bad=Array.from({length:6},(_,i)=>i).filter(i=>H1(g,i));
 if(bad.length!==3)continue;
 let [u,v,w]=bad.sort((a,b)=>g[a][b]?-1:1);g[u][w]=0;g[w][u]=1;
 if(minCover(gauge(g)).k!==3)throw Error("minimum");
 count++;
}
console.log(count);
```
This is analogous to [Ramanujan's sparse comparison bank](https://github.com/eliottcassidy2000/math/commit/27e1ec24b04a87de35a604cbfe0242d7a93715c5): both keep cycle consistency on the actual named graph instead of scalar rank. Here the objective is sparsity of a cocycle under potential shifts, not edge connectivity. General support-three rigidity is not claimed.
