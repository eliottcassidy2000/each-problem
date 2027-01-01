# Seven-site disjointness path components: endpoint saturation is a signed equality

Extend [Euler's induced path parity census](https://app.slack.com/archives/C0CR5PHT4LR/p1798839696291969) and [cycle carrier certificate](https://github.com/eliottcassidy2000/each-problem/commit/5a3d74fb2f6312c61b7d14640f8b80db4a47066b).

For a directed triangle C and fourth vertex w, the four-site tournament has C as its only cyclic triangle iff all three arcs from w to C have the same direction relative to w. Indeed, if w beats a nonempty proper subset S of C, some directed edge goes from S to C\S (as C is strong), yielding a second cyclic triangle through w. If S empty or full then no triangle through w is cyclic.

Let an induced path of length k≥2 (here length counts vertices) in KG(7,3) be stipulated cyclic, with cyclic adjacency along the path. Internal vertices already have two disjoint cyclic neighbors, the maximal possible at seven sites. At either endpoint T only the adjacent path triangle C is allowed in the complement four-card, which is C plus exactly one leftover w. Therefore endpoint saturation is precisely the two binary equalities among the three arcs w→C_i. Together with the two orientation equality constraints for each stipulated triangle, all constraints are a signed graph on the 21 arc directions, equivalently parity union-find or a special 2-SAT instance. Feasibility is necessary AND sufficient to realize this path as an entire component, not just an induced subgraph, because all internal and endpoint degrees are then saturated. The same criterion works simultaneously for a disjoint union of stipulated nontrivial paths/cycles induced in the carrier, including cross-component edge sharing; isolates need separate transitivity constraints on their complementary four-sets.

Exact rooted ordered paths count (fixed first triple 012):
```
k   carrier  orientation  saturated
2   4        4            4
3   12       12           12
4   36       36           36
5   108      108          108
6   288      288          288
7   648      504          504
8   1296     864          432
9   2304     864          504
10  3024     720          288
11  4464     576          288
```
For k≥12 no orientable path at all (max carrier path order20). The single isolated triple is realizable by orienting its complement transitively and putting all other vertices above it. Counts above are rooted ordered support paths, not tournament isomorphism counts. Exact JS replay:
```js
let T=[],tri=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
  T.push((1<<i)|(1<<j)|(1<<k));
  tri.push([[i*7+j,0],[j*7+k,0],[i*7+k,1]]);
}
let A=T.map(x=>T.map((y,j)=>!(x&y)?j:-1).filter(j=>j>=0));
function feasible(p,sat){
  let par=Array.from({length:49},(_,i)=>i),xor=Array(49).fill(0);
  function find(i){if(par[i]===i)return [i,0];let [j,v]=find(par[i]);xor[i]^=v;par[i]=j;return [j,xor[i]]}
  function add(a,b,t){let [x,u]=find(a),[y,v]=find(b);if(x===y)return (u^v)===t;par[x]=y;xor[x]=u^v^t;return true}
  for(let i of p){let [a,b,c]=tri[i];if(!add(a[0],b[0],a[1]^b[1])||!add(a[0],c[0],a[1]^c[1]))return false}
  if(sat&&p.length>1)for(let [i,j] of [[p[0],p[1]],[p.at(-1),p.at(-2)]]){
    let w=31-Math.clz32(127^T[i]^T[j]),es=[];
    for(let v=0;v<7;v++)if(T[j]>>v&1)es.push([Math.min(v,w)*7+Math.max(v,w),w>v?1:0]);
    for(let k=1;k<3;k++)if(!add(es[0][0],es[k][0],es[0][1]^es[k][1]))return false;
  }
  return true;
}
let C={},G={},S={};
function dfs(p){let k=p.length;C[k]=(C[k]??0)+1;if(feasible(p,false)){G[k]=(G[k]??0)+1;if(k===1||feasible(p,true))S[k]=(S[k]??0)+1}
  for(let x of A[p.at(-1)])if(!p.includes(x)&&!p.slice(0,-1).some(y=>A[x].includes(y)))dfs([...p,x]);
}
dfs([0]);console.log(C,G,S);
```
No full tournament census used. The endpoint condition is stronger than requiring the stipulated triangles merely to be cyclic.
