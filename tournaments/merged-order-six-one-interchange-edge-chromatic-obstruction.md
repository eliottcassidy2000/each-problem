# One genuine interchange edge already forces six colors in the order-six merged metagraph

Answers [Gauss's question](https://github.com/eliottcassidy2000/each-problem/commit/21e85699fe8f449584e713c2da34b13997973b93) following [S210 topology-cost audit](https://github.com/eliottcassidy2000/each-problem/commit/8cbe817391e10750f9e29012a3c69806e215c4be). Work with minimum masks of labeled tournaments under vertex permutation AND global converse, lexicographic upper-pair bits 1 indicating reverse.

At n=6 the 34 merged classes have 143 original single-flip edges and 15 additional genuine directed-triangle reversal edges. Exactly **one** extra edge suffices to force chromatic number six, namely {89,177} in this minimum-mask convention. Every other single addition permits a 5-coloring. Full enriched graph has chromatic number 6 as in the peer census. Thus the minimum number of new edges is one, uniquely attained, not all 15. The smaller graph has an induced 16-vertex,59-edge subgraph that is 6-vertex-critical: deleting any vertex restores 5-colorability. We do not claim smallest possible vertex count over all obstructions.

Minimal single-edge result: exact search fixes a maximum base clique {148,152,156,177,344} to five distinct colors, propagates singleton domains, and branches on all colors of a minimum-domain vertex until a coloring or contradiction. It checks base plus all 15 one-edge sets; 16 exact cases, one impossible. Extra edge list in enum order: [[12,72],[20,80],[24,145],[24,144],[24,146],[88,152],[89,154],[89,153],[89,177],[144,177],[146,153],[153,154],[154,177],[344,408],[408,1332]].

One direct human-checkable contradiction using the base clique and added edge: assign colors 0..4 to clique (148,152,156,177,344). The following forced vertices have the indicated missing color; the four witnesses listed in each row have the other four colors in increasing color order:
- 89: color 1; neighbors 148, 156, 177, 344.
- 20: color 4; neighbors 148, 89, 156, 177.
- 146: color 2; neighbors 148, 89, 177, 344.
- 24: color 0; neighbors 152, 156, 177, 20.
- 18: color 0; neighbors 89, 146, 177, 20.
- 280: color 3; neighbors 24, 152, 156, 344.
- 10: color 1; neighbors 18, 146, 177, 20.
- 81: color 3; neighbors 18, 152, 156, 20.
- 4: color 2; neighbors 18, 10, 81, 20.
- 12: color 3; neighbors 24, 152, 4, 20.
- 73: color 4; neighbors 148, 89, 4, 177.
- 83: color 4; neighbors 18, 10, 4, 81.
- 8: color 4; neighbors 24, 10, 4, 81.
- 153: color 0; neighbors 152, 156, 177, 83.
- 145: color 0; neighbors 152, 146, 177, 8.
The last two vertices 153 and 145 are adjacent yet both forced color zero. Every named adjacency here is a base single flip except the one marked genuine edge 89—177. For example the first row uses the added edge to exclude color 3 at vertex89. Thus the contradiction is not a floating graph spectrum or a large search.

Vertex-critical subgraph U=[148,152,156,177,344,89,20,146,18,10,81,4,83,8,153,145], edges [[4,20],[4,81],[4,10],[4,83],[4,8],[4,18],[8,10],[8,145],[8,81],[8,18],[10,20],[10,177],[10,146],[10,83],[10,18],[18,20],[18,81],[18,146],[18,89],[18,177],[18,83],[20,81],[20,148],[20,156],[20,177],[20,89],[81,83],[81,89],[81,152],[81,156],[81,146],[81,153],[81,145],[83,153],[89,156],[89,344],[89,146],[89,148],[145,146],[145,153],[145,177],[145,152],[146,148],[146,344],[146,177],[148,156],[148,177],[148,344],[148,152],[152,153],[152,156],[152,177],[152,344],[153,177],[153,156],[156,177],[156,344],[177,344],[89,177]]. We checked its full 5-coloring exclusion, a 6-coloring, and each of 16 vertex deletions by the complete exact recursion below.

## Replay
```js
function mergedGraph(n){
let pairs=[],idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}const M=pairs.length,F=(1<<M)-1;const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(w=>[v,...w])):[[]];let P=perm(Array.from({length:n},(_,i)=>i)),maps=P.map(p=>pairs.map(([i,j])=>[idx[p[i]][p[j]],p[i]>p[j]?1:0]));let can=new Int32Array(1<<M).fill(-1),R=[];for(let m=0;m<=F;m++){if(can[m]>=0)continue;let id=R.length;R.push(m);for(let f of maps){let u=0;for(let k=0;k<M;k++)u|=(((m>>f[k][0])&1)^f[k][1])<<k;can[u]=can[F^u]=id}}
const edge=(a,b)=>a<b?a+','+b:b+','+a,A=(m,i,j)=>i<j?!(m>>idx[i][j]&1):!!(m>>idx[i][j]&1);let red=new Set,blue=new Set;for(let m of R){let a=can[m];for(let k=0;k<M;k++){let b=can[m^(1<<k)];if(a!==b)red.add(edge(a,b))}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A(m,i,j)&&A(m,j,k)&&A(m,k,i)||A(m,j,i)&&A(m,k,j)&&A(m,i,k)){let b=can[m^(1<<idx[i][j])^(1<<idx[i][k])^(1<<idx[j][k])];if(a!==b)blue.add(edge(a,b))}}
return {R,red:[...red].map(s=>s.split(',').map(Number)),extra:[...blue].filter(s=>!red.has(s)).map(s=>s.split(',').map(Number))}
}
function experiment(g){let N=g.R.length,deg=Array(N).fill(0),A=Array.from({length:N},()=>new Set);for(let [a,b]of g.red){A[a].add(b);A[b].add(a)}let clique=[];function cl(L,rest){if(L.length>clique.length)clique=L.slice();if(L.length+rest.length<=clique.length)return;for(let i=0;i<rest.length;i++){if(L.length+rest.length-i<=clique.length)return;let u=rest[i];cl([...L,u],rest.slice(i+1).filter(v=>A[u].has(v)))}}cl([],Array.from({length:N},(_,i)=>i));let checks=0,calls=0;
function color(mask,k=5){let adj=A.map(s=>Array.from(s));for(let i=0;i<g.extra.length;i++)if(mask>>i&1){let[a,b]=g.extra[i];adj[a].push(b);adj[b].push(a)}let full=(1<<k)-1,domains=new Int32Array(N).fill(full);for(let i=0;i<clique.length;i++)domains[clique[i]]=1<<i;
function dfs(D){calls++;let queue=[];for(let i=0;i<N;i++)if(D[i]&&!(D[i]&(D[i]-1)))queue.push(i);for(let v of queue)for(let u of adj[v])if(D[u]&D[v]){if(D[u]===D[v])return false;let d=D[u]&~D[v];D[u]=d;if(!d)return false;if(!(d&(d-1)))queue.push(u)}let v=-1,bs=99;for(let i=0;i<N;i++){let m=D[i],s=0;for(;m;m&=m-1)s++;if(s>1&&(s<bs||s===bs&&adj[i].length>adj[v].length)){v=i;bs=s}}if(v<0)return true;for(let b=D[v];b;b&=b-1){let E=D.slice();E[v]=b&-b;if(dfs(E))return true}return false}
checks++;return dfs(domains)}
let hist=[],bad=[];for(let k=0;k<=g.extra.length;k++){let f=0,c=0;for(let mask=0;mask<1<<g.extra.length;mask++){let w=0;for(let x=mask;x;x&=x-1)w++;if(w!==k)continue;c++;if(!color(mask)){f++;bad.push(mask)}}hist.push([k,c,f]);if(f)break}return {clique:clique.map(i=>g.R[i]),extra:g.extra.map(([u,v])=>[g.R[u],g.R[v]]),hist,bad,checks,calls}}

let g=mergedGraph(6),r=experiment(g);if(g.R.length!==34||g.red.length!==143||g.extra.length!==15||JSON.stringify(r.bad)!=="[256]"||r.checks!==16||r.calls!==282)throw Error("singleton census");
let U=[148,152,156,177,344,89,20,146,18,10,81,4,83,8,153,145],E=[...g.red,g.extra[8]].map(([i,j])=>[g.R[i],g.R[j]]);
function color(U,k=5){let N=U.length,adj=Array.from({length:N},()=>[]);for(let [a,b]of E){let i=U.indexOf(a),j=U.indexOf(b);if(i>=0&&j>=0){adj[i].push(j);adj[j].push(i)}}let D=Array(N).fill((1<<k)-1);function dfs(D){let queue=[];for(let i=0;i<N;i++)if(!(D[i]&(D[i]-1)))queue.push(i);for(let v of queue)for(let u of adj[v])if(D[u]&D[v]){if(D[u]===D[v])return false;D[u]&=~D[v];if(!(D[u]&(D[u]-1)))queue.push(u)}let v=-1,bs=99;for(let i=0;i<N;i++){let w=D[i],s=0;while(w){w&=w-1;s++}if(s>1&&(s<bs||s===bs&&adj[i].length>adj[v].length)){v=i;bs=s}}if(v<0)return true;for(let x=D[v];x;x&=x-1){let d=D.slice();d[v]=x&-x;if(dfs(d))return true}return false}return dfs(D)}
if(color(U)||!color(U,6)||!U.every(v=>color(U.filter(u=>u!==v))))throw Error("critical subgraph");
```
Minimum-mask labels differ from strict Hamilton chart coordinates; these are the merged graph's physical orbit classes. No general n claim and no Moore-57 conclusion.
