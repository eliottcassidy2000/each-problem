# A missing four-cycle cannot obstruct a common Hamilton path in a strongly connected partial tournament

This sharpens the [four-edit counterexample and star analysis](https://github.com/eliottcassidy2000/math/commit/7eed699ff4cdec49d57d8ce1f884388b35c914a1) and the [16 distinct corner classes](https://github.com/eliottcassidy2000/each-problem/commit/c0522cf2cc23c7d7d25c1143e24364443870bea0).

**Theorem.** Let D be an orientation of a complete graph with exactly the four edges of a C4 missing. If D is strongly connected, it has a directed Hamilton path; equivalently the 16 completions have one common Hamilton path. In particular the known four-edit failure cannot have all 16 corners strongly connected. No condition on scalar H values or cube-side neutrality is needed.

Write the two opposite pairs of the missing C4 as a→a', b→b'. All four cross edges between these two pairs are missing, and C consists of all other vertices. D[C] is a tournament. Its strongly connected components C_1,…,C_s have a total order with all cross edges pointing forward.

For x among the four marked endpoints define L_x as the earliest component containing an outneighbor of x, or s+1 if none, and R_x as the latest component containing an inneighbor of x, or 0 if none. For distinct endpoints x,y there is a path x→C→y with nonempty interior entirely in C iff L_x≤R_y. Indeed in the equality case use strong connectivity within that component; in the strict case the forward cross arc connects two suitable witnesses. Conversely a path in C cannot move backwards between components. Thus the path can be confined to components in [L_x,R_y].

If L_(a')≤R_b the path a→a'→C→b→b' contains all four marks. If L_(b')≤R_a there is the symmetric path. Assume both fail, so L_(a')>R_b and L_(b')>R_a. Exchange the names of the pairs if needed to arrange L_(a')≤L_(b').

Construct the auxiliary digraph on the four endpoints, retaining the internal two arcs and adding each possible path through C as one directed edge. It is strongly connected when D is: compress each walk between consecutive marked endpoints. Because L_(b')≥L_(a')>R_b and L_(b')>R_a, b' has no outgoing compressed edge to a or b. Also a' has no edge to b. Strong connectivity now forces a'→a (the only possible exit from {a',b'} to {a,b}), and a→b (the only possible incoming edge to b from the other three). The path a'→C→a uses components with indices at least L_(a'), whereas a→C→b uses components at most R_b<L_(a'). These two paths can therefore be chosen vertex-disjoint in C. Concatenate them with b→b' to produce a directed path through all marked endpoints.

All missing edges have now been confined to that path's vertices. Insert each unused vertex of C by the ordinary tournament insertion argument: prepend if it points to the first vertex, append if every path vertex points to it, or use the first vertex it points to and insert just before it. All relevant arcs exist. This gives a Hamilton path in D and every completion.

**All corners strong iff D strong.** If D is strong, adding arcs preserves strong connectivity. Otherwise take a source SCC of D and orient all missing crossing arcs out of this component; the resulting corner lacks an incoming arc to it, so is not strong. This applies to any missing graph. Hence an all-strong four-dimensional C4 cube has a common path at every order.

## Reproduced small census

Fix marks 01,03,12,23; enumerate all nonmarked arc orientations and test the literal directed graph with the marked arcs deleted. Count directed Hamilton paths by endpoint subset DP. In order 6, 368 of 2^11 partial orientations fail to have a path, none strong. Exactly 32 have unequal H on every cube side (multiplying by the 45 physical C4 choices gives the reported 1440). Order 7: 5480 of 2^17 fail, none strong; exactly 192 have all-side H changes. The fixed-six-board one-vertex extension sweep has only a pure source and pure sink preserving both requirements, out of 64 port words. These are finite cross-checks, not the proof.

Replay (JS):
```js

function scan(n){
 const edges=[],mk=[[0,1],[0,3],[1,2],[2,3]],masks=mk.map(([i,j])=>1<<j|1<<i);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!mk.some(([a,b])=>a==i&&b==j))edges.push([i,j]);
 const N=1<<n,full=N-1,A=new Int32Array(n),D=new Int32Array(N);
 function path(){D.fill(0);for(let v=0;v<n;v++)D[1<<v]=1<<v;for(let s=1;s<N;s++){let d=D[s];while(d){let b=d&-d;d^=b;let add=A[31-Math.clz32(b)]&~s;while(add){let c=add&-add;add^=c;D[s|c]|=c}}}return !!D[full]}
 function strong(){for(let v=0;v<n;v++){let s=1<<v,old=0;while(s!==old){old=s;let d=s;while(d){let b=d&-d;d^=b;s|=A[31-Math.clz32(b)]}}if(s!==full)return false}return true}
 function hp(){const D=new Float64Array(N*n);for(let v=0;v<n;v++)D[(1<<v)*n+v]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s*n+i]){let d=A[i]&~s;while(d){let b=d&-d;d^=b;D[(s|b)*n+31-Math.clz32(b)]+=D[s*n+i]}}let z=0;for(let i=0;i<n;i++)z+=D[full*n+i];return z}
 let fails=0,strongfail=0,allnon=0,strongnon=0,anystrongCube=0,failDegree={},example=null;
 for(let z=0;z<2**edges.length;z++){A.fill(0);edges.forEach(([i,j],k)=>{if(z>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
 if(path())continue;fails++;let s=strong();if(s)strongfail++;
 let h=[],ss=0;
 for(let b=0;b<16;b++){mk.forEach(([i,j],k)=>{A[i]&=~(1<<j);A[j]&=~(1<<i);if(b>>k&1)A[i]|=1<<j;else A[j]|=1<<i});h.push(hp());ss+=strong()}
 let non=h.every((x,z)=>mk.every((e,k)=>x!==h[z^1<<k]));if(non){allnon++;if(s){strongnon++;example={z,h}}if(ss==16)anystrongCube++;failDegree[ss]=(failDegree[ss]||0)+1}
 } return {n,edges:edges.length,fails,strongfail,allnon,strongnon,anystrongCube,failDegree,example}
}

console.log(scan(6),scan(7));
```

Archive lenses:
- [Two-shore endpoint gates](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/erdos600_forest_two_shore_endpoint_gates_sharp_connected_20261214.md): opposite alternating expansions cannot share a matched pair, by a maximal-matching path obstruction. Here strict SCC order instead supplies literal disjoint connectors.
- [Two-apex single-seam strong gluing](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/chan-pak-strong-two-apex-single-seam-all-splits.md): its exact path count distinguishes the endpoint seam from the product. Here the ordered exterior component seam gives existence, not a count formula.
- [Three-state last-gap pressure](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/hardy-chan-pak-anchor-chain-last-gap-pressure.md): a small mark retains the dependency across adjacent rungs; here the earliest and latest reachable SCC are sufficient for a marked connector.

This does not classify four-edge missing forests or prove Chan–Pak. The strong C4 conclusion is unconditional.
