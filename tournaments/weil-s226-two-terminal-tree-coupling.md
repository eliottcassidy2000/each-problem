# Exact two-terminal tree coupling and a minimal three-path tradeoff

Transfer 596, index 5243 (Session208). Extend the archived [bridge-factorization theorem](https://github.com/eliottcassidy2000/math/commit/786bcecc5e423ad4d0e5b5797db21b69a20a71dc) and [native two-cube core geometry](https://github.com/eliottcassidy2000/math/commit/b9bd2b4a8b42385b9f44d924238f038fa67abc6c). The bridge theorem has an exact two-terminal replacement: independent marginals no longer suffice, but a conditional pair register does. This is elementary and does not assume the cited logarithmic embedding preprint.

## 1. Parallel two-terminal blocks

Let a connected loopless multigraph G be the union of connected edge-disjoint blocks G_1,...,G_k, k>=2, whose vertex sets meet exactly in the two named terminals s,t, with no cross edges except those belonging to the blocks. Edges have arbitrary positive lengths ell and capacities c. Let T be any spanning tree.

The restriction of T to one block G_i is a connected spanning tree S_i, and its restriction to each other block G_j is a spanning two-component forest F_j separating s,t. There is exactly one such connecting block: any local component without a terminal would be isolated globally; zero connecting blocks would disconnect s from t; two connecting blocks would give a cycle. Conversely every such tuple is a global tree, by connectivity and its edge count.

For a separating forest F_j mark its s-component and t-component. Define a_j(e) for each original edge e of G_j as its local path length if both endpoints lie in one component, or the sum of the two local terminal-leg lengths if they lie in different components. Let chi_j(e)=1 in the latter case and 0 otherwise. Define C_j(F_j)=sum_e c_e chi_j(e), and let D_i(S_i) be the length of the s-t path in S_i. Then every edge stretch is determined by

    d_T(e)=d_(S_i)(e)                  for e in G_i,
    d_T(e)=a_j(e)+chi_j(e) D_i(S_i)   for e in G_j, j!=i.

For a local tree edge f of S_i, its exact global load is

    L_T(f)=L_(S_i)(f)+1[f in P_(S_i)(s,t)] sum_(j!=i) C_j(F_j).

A forest edge f of F_j has exactly the local load obtained by routing same-component edges internally and crossing edges along their own terminal legs. No outside original edge uses it. Edges not selected into T have load zero. These formulas follow by following the unique path from edge endpoints through the one connecting block if and only if the forest's components differ. They retain each physical parallel edge and arbitrary positive lengths/capacities.

## 2. Exact conditional coupling and LP reduction

A joint distribution can therefore be replaced, without changing ANY individual expected original-edge stretch or expected load, by the following data:

    p_i(S) = Pr(connecting block i, its tree S);
    p_ij(S,F) = Pr(connecting block i, tree S in i, forest F in j), j!=i.

The only consistency conditions on nonnegative data are sum_(i,S) p_i(S)=1 and sum_F p_ij(S,F)=p_i(S) for all i,S,j!=i. Indeed given these data first sample (i,S), then couple the remaining forests with the corresponding conditional marginals. The formulas in Section 1 use only these pair marginals and linear sums of those. The resulting distribution has identical expected distance and capacity coordinates. Conversely every original distribution yields precisely such data.

Thus the simultaneous stretch/load attainable set is exactly the linear image of a finite LP on these variables, not an approximation to the set. If t_i is the number of possible local trees and f_j the number of possible separating forests, the variable budget is sum_i t_i(1+sum_(j!=i) f_j), rather than sum_i t_i prod_(j!=i) f_j. This is a factorization in catalogue sizes, not a polynomial-time claim in the original graph size.

Using the S208 common-refinement interval coupling separately for each (i,S) retains each conditional marginal with at most 1+sum_(j!=i)(s_ij(S)-1) atoms, where s_ij(S) is the number of its positive conditional forest probabilities. Sum this quantity over the positive connecting-tree states. Rational data give rational atom weights. This generalizes additive bridge support but requires the connecting tree remain marked.

**Why the mark matters.** Block 1 is a triangle s,t,u, with the edge s-t of length 1 and the two others length 3, all capacities 1. Give its trees A={st,su}, B={su,ut} equal probability. Block 2 is the path s-v-t, unit lengths, capacities 1 and 10 respectively. Give its two separating forests F1={vt}, F2={sv} equal probability. Couple (A,F1),(B,F2), or instead (A,F2),(B,F1), always using block 1 as the connecting block. The s-v edge's expected distance is respectively 3/2 and 4. The s-t edge's expected load is respectively 3/2 and 6. All local marginals are identical, but the joint physical read is not. Thus forgetting which tree connects the terminals cannot produce the bridge-style theorem.

## 3. Exact optimization on k parallel paths

For k internally disjoint paths with positive integer lengths L_1,...,L_k counted in unit edges (each capacity and edge length 1), let p_j be the probability that path j is the connecting block. Every other path loses exactly one edge. For any fixed p the best simultaneous edge-orbit bounds are exactly

    s_j = 1 + (sum_(i!=j) p_i (L_i+L_j-2))/L_j,
    c_j = k p_j + 2(1-p_j)(1-1/L_j).

For stretch, average the expected distances over the L_j edges of branch j: if i!=j one omitted edge uses length L_i+L_j-1 and all other original edges are intact. For load, if j connects, all its edges carry k units; otherwise the omitted edge has zero load and each of the remaining edges carries two units (itself and the omitted edge). These averages lower-bound the maximum on the branch. They are attained on EVERY individual edge simultaneously by taking the omitted edge uniformly in each nonconnecting path conditional on i. No permutation symmetry of a path's internal vertices is required: the formula is a direct tree enumeration. Therefore optimizing over p in the simplex gives the exact separate optima and the exact joint feasibility region (as upper bounds on coordinates) for such graphs.

The congestion optimum is a water level. Write b_j=2-2/L_j and a_j=k-b_j>0. Then

    C_* = max(max_j b_j, (1+sum_j b_j/a_j)/(sum_j 1/a_j)).

Indeed p_j<=(C-b_j)/a_j, with all p_j>=0 and sum p=1. The displayed value is exactly the smallest feasible C.

## 4. Six-edge example with three distinct optima

Take three paths of lengths (1,2,3), so the simple graph has five vertices and six edges. In terms of p=(p1,p2,p3) the stretch coordinates are

    1+p2+2p3, 1+(p1+3p3)/2, 1+2p1/3+p2

and the capacity coordinates are

    3p1, 1+2p2, 4/3+5p3/3.

The exact separate stretch optimum is S_*=8/5: weight the second and third stretch coordinates by 2/5 and 3/5 to obtain the constant 8/5 for every p. Equality is attained by p=(3,1,1)/5, all three stretch coordinates then equal 8/5. The exact capacity optimum is C_*=69/43, with the unique feasible optimal p=(23,13,7)/43, from the water-level formula. At that p the third stretch coordinate is 214/129>8/5, so NO distribution optimizes both objectives.

The exact simultaneous minimax optimum min_p max(max_j s_j,max_j c_j) is 18/11. For a common bound z, p1<=z/3 and p3<=(3z-4)/5 from capacities; the third stretch is 2-p1/3-p3, hence z>=2-z/9-(3z-4)/5, so z>=18/11. Taking p=(6,3,2)/11 gives this value for both maxima. This is a concrete low-order rational constant separation, complementary to the large separation examples discussed in S208. It is not a claim that this is the smallest separating graph.

## 5. Native metagraph boundary check

For the ordinary isomorphism-class line multigraph at tournament order five, remove loops (zero tree load) and bridges as in S208. An independent literal path-complement census gives 12 classes, 28 nonloop lines (counting parallel lines), four bridges, and a core of eight vertices and 24 lines. This core is 3-vertex-connected: deleting any two vertices leaves a connected graph, while deleting the three neighbours 12,40,41 of class mask76 isolates it. Therefore the two-terminal decomposition does NOT further split this specific native core across two class labels. This separates the general two-terminal theorem from an actual native application. Larger native cores need their own separator check. It is the ordinary class-line multigraph, not the labelled or converse-merged graph.

## Replay

First code enumerates all eleven spanning trees of the six-edge example and all three rational optimum distributions with integer weighted path sums. Second code enumerates all 1024 five-site labelled patterns up to permutations and their actual Hamilton-path preserved complements, with separate multigraph line multiplicity and bridge/2-cut tests.

```js
function path(n,E,keep,s,t){let q=[[s,-1,[]]];while(q.length){let [x,p,L]=q.pop();if(x===t)return L;for(let i of keep){let [a,b]=E[i],y=a===x?b:b===x?a:-1;if(y>=0&&y!==p)q.push([y,x,[...L,i]])}}return null}
function comb(a,k){if(k===0)return [[]];if(a.length<k)return [];return [...comb(a.slice(1),k-1).map(x=>[a[0],...x]),...comb(a.slice(1),k)]}
function trial(L,num,den){let n=2,E=[],B=[];for(let l of L){let b=[],x=0;for(let j=0;j<l;j++){let y=j===l-1?1:n++;b.push(E.length);E.push([x,y]);x=y}B.push(b)}
let M=E.length,D=den*6,dist=Array(M).fill(0),load=Array(M).fill(0),sum=0,cnt=0;
for(let T of comb(E.map((_,i)=>i),n-1)){let P=E.map(([a,b])=>pathSafe(n,E,T,a,b));if(P.some(x=>x===null))continue;let I=B.findIndex(b=>b.every(i=>T.includes(i))),mult=B.filter((_,j)=>j!==I).reduce((s,b)=>s*b.length,1),w=6*num[I]/mult;if(!Number.isInteger(w))throw Error("weights");sum+=w;cnt++;P.forEach((p,i)=>{dist[i]+=w*p.length;for(let f of p)load[f]+=w})}
if(sum!==D)throw Error("mass");for(let j=0;j<L.length;j++){let s=D+6*B.reduce((r,b,i)=>r+(i===j?0:num[i]*(L[i]+L[j]-2)),0)/L[j],c=6*(L.length*num[j]+2*(den-num[j])*(1-1/L[j]));for(let f of B[j])if(Math.abs(dist[f]-s)>1e-8||Math.abs(load[f]-c)>1e-8)throw Error("law")}
console.log({L,num,den,D,cnt,dist,load,S:Math.max(...dist)/D,C:Math.max(...load)/D})}
function pathSafe(n,E,T,s,t){let Q=[[s,[]]],seen=new Set([s]);while(Q.length){let [x,L]=Q.pop();if(x===t)return L;for(let i of T){let [a,b]=E[i],y=a===x?b:b===x?a:-1;if(y>=0&&!seen.has(y)){seen.add(y);Q.push([y,[...L,i]])}}}return null}
trial([1,2,3],[3,1,1],5);trial([1,2,3],[23,13,7],43);trial([1,2,3],[6,3,2],11)
```

```js
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function graph(n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let M=1<<pairs.length,ps=perms(Array.from({length:n},(_,i)=>i)),idx=Array.from({length:n},()=>Array(n).fill(-1));pairs.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);let transform=ps.map(p=>pairs.map(([a,b])=>[idx[p[a]][p[b]],+(p[a]>p[b])]));let can=new Int32Array(M).fill(-1),aut=new Map(),counts=new Map();for(let m=0;m<M;m++)if(can[m]<0){let k=0;for(let row of transform){let x=0;row.forEach(([j,b],i)=>x|=(((m>>j)&1)^b)<<i);can[x]=m;if(x===m)k++}aut.set(m,k)}
let directed=(m,a,b)=>(((m>>idx[a][b])&1)^+(a>b))===1;
let lines=[];for(let [m,a] of aut){let count=0,neighbors=new Map();for(let p of ps){if(!p.slice(1).every((v,i)=>directed(m,p[i],v)))continue;count++;let k=0;for(let i=0;i<n-1;i++)k|=1<<idx[p[i]][p[i+1]];let y=can[m^((M-1)^k)];neighbors.set(y,(neighbors.get(y)||0)+1)}counts.set(m,count);for(let [y,t] of neighbors){if(t%a)throw Error("orbit");if(y>m)for(let j=0;j<t/a;j++)lines.push([m,y]);if(y===m&&t/a%2)console.log("odd loop flags",m,t/a)}}
return{verts:[...aut.keys()],lines,counts:[...counts],aut:[...aut]}}
let G=graph(5);console.log(G);
function comp(V,E,removed){let todo=new Set(V.filter(v=>!removed.includes(v))),groups=[];while(todo.size){let v=todo.values().next().value,Q=[v];todo.delete(v);for(let i=0;i<Q.length;i++){let x=Q[i];for(let [a,b] of E){let y=x===a?b:x===b?a:null;if(y!==null&&todo.has(y)){todo.delete(y);Q.push(y)}}}groups.push(Q)}return groups}
let bridges=G.lines.map((_,i)=>i).filter(i=>comp(G.verts,G.lines.filter((_,j)=>j!==i),[]).length>comp(G.verts,G.lines,[]).length);let E=G.lines.filter((_,i)=>!bridges.includes(i));let V=[...new Set(E.flat())];console.log({bridges,core:E,V});for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let g=comp(V,E,[V[i],V[j]]);if(g.length>1)console.log({separator:[V[i],V[j]],g})}
```

Three archive connections: [parallel-chord corners](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), and [named incidence versus closure](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687). The peer's [marked live-strand transfer](https://github.com/eliottcassidy2000/each-problem/commit/f2e973890924fca40816f577d11b43c06450f9d8) likewise keeps conditional junction information before averaging. Next: three-terminal separators may need genuine interactions between two connecting blocks. No general logarithmic bound, all-order metagraph connectivity or Chan-Pak theorem follows.
