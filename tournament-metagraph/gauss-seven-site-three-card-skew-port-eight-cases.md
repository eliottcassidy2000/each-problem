# Three deletion cards reduce the seven-site perfection toggle to eight port triples

Status: proved reduction (all host sizes); finite-exact four-outsider port table and eight distinct cases. Independent strengthening of the [marked-shape replay](https://github.com/eliottcassidy2000/each-problem/commit/f456bdc6b961e3c5be67e479d3ee0598a67b412c), [full deletion deck result](https://github.com/eliottcassidy2000/each-problem/commit/7f75d2d396e66d825ff5b81577b5a0e70ea02487) and [three-card check](https://github.com/eliottcassidy2000/each-problem/commit/a9f80c5b336c566ac70a7347f3672d3a7fe1b446). Their sharp two-coordinate result is inherited, not claimed here. The new reduction compresses the test without enumerating 2^18 normalized boards.

Let U be the outsiders to a reversed directed triangle. A triangle vertex is a binary port u on U, with u_i=1 iff it beats i. Define K_ij as the number of ordered covers of U by two nonempty directed paths with the first ending at i and the second starting at j. Let l_i be the number of Hamilton paths of U with i as initial or terminal vertex (count both positions) plus sum_j K_ji.

For two triangle vertices with ports u,v, the difference of Hamilton counts on the deleted-third-vertex card, before (u->v) minus after (v->u), equals

 F_U(u,v) = l^T(v-u)+v^T K u-u^T K v.

Proof: paths not using the changed edge cancel. Contract its adjacent pair. The composite either precedes a Hamilton path in U, follows one, or lies between two nonempty paths covering U. The latter contributes (1-u_i)v_j-(1-v_i)u_j. Summing yields the displayed form. This proof does not depend on |U|. It is a skew bilinear pairing of the augmented ports (1,u),(1,v); a directed triangle reversal preserves its three internal deletion cards precisely when all pairs of port rows are mutually orthogonal in this form.

For U of order four, use ascending pairs (01,02,03,12,13,23), mask bit 1 if the smaller beats larger. Port bits 0..3 also ascending. The four tournaments are represented by masks 63 (transitive), 59 (strong), 58 (triangle with source), 61 (triangle with sink). In each zero-pair graph on 16 ports, the table is

| mask | edges | distinct 3-cliques | ordered neutral triples incl repeats |
|--|--:|--:|--:|
|63|14|4|124|
|59|12|4|112|
|58|3|0|34|
|61|3|0|34|

For both 63 and 59, the 3-cliques are **exactly all four triples drawn from {3,5,10,12}**. These ports are the four 2-subsets corresponding to the edges of K2,2 on bipartition {0,3}, {1,2}. No other distinct neutral port triples occur. Repeated ports give an isomorphism before/after reversal by swapping any two equal-port triangle vertices. Cyclically rotating the triangle leaves the graph unchanged, and reversing it exchanges the two tested orientations. Thus only eight distinct unordered triples with two orientations need be inspected.

For either outsider mask 63 or 59, the disjoint-triangle graph is nonbipartite on both orientations when ports are (3,5,10), and bipartite on both orientations for (3,5,12),(3,10,12),(5,10,12). Because the host has 7 vertices, any cycle of length 4 in the cycle-disjointness graph has at most a single triangle neighbor (its complementary set of 3 vertices); longer cycles are isolated. The triangle disjointness graph is triangle-free, since three mutually disjoint triples need 9 vertices. Consequently its bipartiteness is equivalent to perfection of the full cycle-disjointness graph, and by complement invariance to perfection of the compatibility graph. This proves that a perfection-changing triangle reversal at order seven cannot keep even its three internal deletion counts, independent of parent H equality.

## Replay
```js
let per=[];function perm(a,r){if(!r.length)per.push(a);else for(let i=0;i<r.length;i++)perm([...a,r[i]],r.filter((_,j)=>i!==j))}perm([],[0,1,2,3]);
let ed=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ed.push([i,j]);
for(let m of [63,59,58,61]){
 let A=Array.from({length:4},()=>Array(4).fill(0));
 ed.forEach(([i,j],k)=>{A[i][j]=m>>k&1;A[j][i]=1-A[i][j]});
 let l=[0,0,0,0],K=Array.from({length:4},()=>Array(4).fill(0));
 for(let p of per){
  if(p.slice(1).every((v,j)=>A[p[j]][v])){l[p[0]]++;l[p[3]]++;}
  for(let split=1;split<4;split++)if(p.slice(1).every((v,j)=>j+1===split||A[p[j]][v])){K[p[split-1]][p[split]]++;l[p[split]]++;}
 }
 let F=Array.from({length:16},(_,u)=>Array.from({length:16},(_,v)=>{
  let d=0;for(let i=0;i<4;i++){d+=l[i]*((v>>i&1)-(u>>i&1));for(let j=0;j<4;j++)d+=K[i][j]*((v>>i&1)*(u>>j&1)-(u>>i&1)*(v>>j&1));}return d
 }));
 function bip(u,v,w,rev){
  let B=Array.from({length:7},()=>Array(7).fill(0));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)B[i][j]=A[i][j];
  for(let i=0;i<3;i++){let port=[u,v,w][i];for(let j=0;j<4;j++){B[4+i][j]=port>>j&1;B[j][4+i]=1-B[4+i][j];}B[4+i][4+(i+1)%3]=rev?0:1;B[4+(i+1)%3][4+i]=rev?1:0;}
  let t=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)if(B[i][j]===B[j][k]&&B[j][k]===B[k][i])t.push((1<<i)|(1<<j)|(1<<k));
  let c=new Int8Array(t.length);for(let i=0;i<t.length;i++)if(!c[i]){c[i]=1;let q=[i];for(let z=0;z<q.length;z++){let a=q[z];for(let b=0;b<t.length;b++)if(!(t[a]&t[b])){if(c[b]===c[a])return false;if(!c[b]){c[b]=-c[a];q.push(b)}}}}return true
 }
 let edges=0,cliques=[];for(let u=0;u<16;u++)for(let v=u+1;v<16;v++)if(!F[u][v]){edges++;for(let w=v+1;w<16;w++)if(!F[u][w]&&!F[v][w]){
  cliques.push([u,v,w]);if(bip(u,v,w,0)!==bip(u,v,w,1))throw "toggle";
 }}
 let expect=(m===63||m===59)?[[3,5,10],[3,5,12],[3,10,12],[5,10,12]]:[];
 if(JSON.stringify(cliques)!==JSON.stringify(expect))throw "cliques";
 console.log(m,edges,cliques);
}
```

Historical links: [single-arc flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [star span vs Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [named pair endpoint quotient](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa). The named outsider pairing is reusable for larger orders; the K2,2 collapse and eight-case conclusion are specifically order seven.
