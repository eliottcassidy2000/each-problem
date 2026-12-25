# Plasma digit-window rigidity: a four-carry finite graph gives linear counter-witnesses

25 Dec 2026. Following actual [automatic_relations.tex L801–1000](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex#L801-L1000), following the earlier L1–800 receipt. This passage finishes Fourier rigidity for fixed digit windows, treats bounded end corrections and Nashida's tiling simulations, and introduces normal numerals. Here we convert its interior-digit obstruction into a finite directed cycle test and strengthen an unbounded violation to a linear-in-digit-length one. This is a limitation on fixed-window ranking attempts, not a Collatz disproof.

Let b≥2,k≥1 and φ be any real weight on b^k digit words. For an integer n let V(n) be the sum of the weights of its overlapping canonical k-windows, with any additional bounded real correction A(n). Write μ for the digit-uniform mean of φ.

**Theorem.** Exactly one of the following holds.

1. φ minus μ is a de Bruijn coboundary, i.e. φ(d_1…d_k)=μ+g(d_2…d_k)−g(d_1…d_(k−1)); then V(n)=μℓ_b(n)+O(1), as in the source.
2. One of two explicitly constructed weighted graphs of at most 4 b^(k−1) vertices and 4 b^k edges contains a negative simple directed cycle. From repetitions of this single cycle one obtains positive integers n→Tn of arbitrarily large size at which
       V(Tn)−V(n) ≥ c log_b n − O(1)
   with c>0 the negative cycle mean in absolute value. The edge types are fixed (one graph always even, the other always odd), but the witnessed n need not belong to one physical orbit.

Thus rational window weights admit an exact finite negative-cycle audit with a repeating digit witness. No fixed bounded end correction can remove these growing one-step violations. The constant/coboundary exception remains subject to the source's separate long-rise/long-halving test, which forces μ=0 if one wants nonincrease on every sufficiently large step.

## 1. The literal four carry states

For x∈[0,1), let z_j={b^j x}, and define c_a(j)=floor(a z_j) for a=2,3. The two carries have only four simultaneous possibilities:
    C={(0,0),(0,1),(1,1),(1,2)}.
They correspond to the intervals cut by 1/3,1/2,2/3. If the next ordinary digit is d, the carry equations are
    a d + c_a(j+1) = b c_a(j) + e_a(j),
where e_a(j) is the corresponding digit of {a x}. For each d∈{0,…,b−1} and each terminal carry pair c'∈C there is exactly one initial pair c, namely the componentwise floors of (a d+c'_a)/b. The arc c→c' carries the three digits (d,e_2,e_3).

Every finite directed path is physically realizable: take any terminal fraction in the interior of its carry interval, then work backward by z_j=(d_j+z_(j+1))/b. The carry equations hold exactly, and each predecessor is in the asserted nonempty cell. Conversely every fraction gives such a path. In particular an arbitrary number of repetitions of a directed cycle can be realized on an actual fraction, even if its infinite limiting fraction is a cell endpoint.

## 2. Higher blocks and negative means

Take as vertices paths of length k−1 in the carry graph, including the original four vertices when k=1. A transition appends one digit triple and removes the oldest edge. Each length-k path carries three words w_1,w_2,w_3 and produces two possible weights
    D_even = φ(w_2)−φ(w_1),
    D_odd  = φ(w_2)−φ(w_3).
There are exactly 4 b^(k−1) states and 4 b^k arcs, because each path is uniquely determined by its terminal carry pair and its word of ordinary digits.

The weight of any h-edge path is S_h(2x)−S_h(x) or S_h(2x)−S_h(3x) for a physical fraction x, with S_h the sum over h windows as in the paper. If both graphs have no negative cycle, removing cycles from paths bounds both of these differences below by −(4b^(k−1)−1)·2||φ||∞ uniformly in x,h. The Fourier proof in the source uses precisely those two uniform lower bounds to deduce that the centered weights are a de Bruijn coboundary: both differences have mean zero, uniform L1 bounds and O(sqrt(h)) L4 bounds; Parseval then forces each persistent Fourier difference to vanish; the displayed C(q) recurrence gives C(q)=0 and the averaging-operator argument identifies the coboundary. This implication needs neither the later long odd/halving arguments nor an actual global monotonicity assumption.

Conversely a centered coboundary makes the two interior differences uniformly bounded, since the constant μ cancels in equal-length window counts and the telescoping remainders depend on finitely many endpoints. Repeating a negative directed cycle would make the corresponding difference arbitrarily negative. This proves the dichotomy and equivalence.

In case 2 choose a negative simple cycle (finite decomposition of any negative closed walk guarantees one). Repeat it j times, making h=jL interior windows and difference −c h. The carry construction in Plasma L~752–793 now supplies actual n=2m or n=2m+1, where m=B(b^h+u)+t, 0≤t<B and B=b^s≥24 is fixed, and the h relevant digits of m,2m,2m+1,3m+2 agree with x,2x,2x,3x (only boundedly many end windows differ). Thus n has length h+O(1). The additional bounded end correction also changes the difference only by O(1). The actual V(Tn)−V(n) is ≥c h−O(1), as asserted. This proves much more than just existence of an isolated violating finite step, though it does not assert repeated violation along a single Collatz trajectory.

For rational weights, use integer scaling and Bellman–Ford from a super-source to find a negative cycle. This turns the obstruction into a finite certificate that can be checked by exact additions rather than asymptotic norms.

## 3. Exact controls

Enumerating all binary-valued window weights for (b,k)=(2,1),(2,2),(2,3),(3,1),(3,2),(4,1),(4,2) gives 66,348 tables. In each case negative-cycle absence agrees exactly with the coboundary potential constraints in the centered de Bruijn graph. Only the two constant binary tables survive in each tested pair; no assertion about arbitrary real weights having to be constant.

```js
function graph(b,k){
 let cells=[[0,0],[0,1],[1,1],[1,2]],edges=[];
 for(let [j,c] of cells.entries())for(let d=0;d<b;d++){
  let p=cells.findIndex(x=>x[0]===Math.floor((2*d+c[0])/b)&&x[1]===Math.floor((3*d+c[1])/b));
  if(p<0)throw Error("cell");
  edges.push({u:p,v:j,d:[d,(2*d+c[0])%b,(3*d+c[1])%b]});
 }
 let paths=Array.from({length:4},(_,u)=>({u,v:u,ids:[]}));
 for(let l=0;l<k-1;l++){let p=[];for(let x of paths)for(let [i,e] of edges.entries())if(e.u===x.v)p.push({u:x.u,v:e.v,ids:[...x.ids,i]});paths=p}
 let ids=new Map(paths.map((x,i)=>[x.u+":"+x.ids,i])),G=[];
 for(let [i,p] of paths.entries())for(let [j,e] of edges.entries())if(e.u===p.v){
  let P=[...p.ids,j],u=k===1?e.v:edges[P[0]].v,q=ids.get(u+":"+P.slice(1));
  if(q===undefined)throw Error("path");
  let v=[0,1,2].map(c=>P.reduce((s,j)=>s*b+edges[j].d[c],0));G.push({u:i,v:q,idx:v})
 }
 return {n:paths.length,G}
}
function neg(G,w,a){let d=Array(G.n).fill(0);for(let i=0;i<G.n;i++){let changed=false;
 for(let e of G.G){let v=d[e.u]+w[e.idx[1]]-w[e.idx[a]];if(v<d[e.v]){d[e.v]=v;changed=true}}
 if(!changed)return false}return true}
function cob(w,b,k){let m=w.length,mu=w.reduce((a,b)=>a+b,0),n=m/b,g=Array(n).fill(null);g[0]=0;
 for(let z=0;z<n;z++)for(let i=0;i<m;i++){let u=Math.floor(i/b),v=i%n,wgt=w[i]*m-mu;
 if(g[u]!==null&&g[v]===null)g[v]=g[u]+wgt;if(g[v]!==null&&g[u]===null)g[u]=g[v]-wgt}
 return w.every((x,i)=>g[i%n]-g[Math.floor(i/b)]===x*m-mu)}
let checks=0;for(let [b,k] of [[2,1],[2,2],[2,3],[3,1],[3,2],[4,1],[4,2]]){
 let g=graph(b,k),m=b**k,c=0;
 for(let mask=0;mask<(1<<m);mask++){let w=Array.from({length:m},(_,i)=>mask>>i&1),is=cob(w,b,k);
 if(is===(neg(g,w,0)||neg(g,w,2)))throw Error([b,k,mask]);if(is)c++;checks++}
 if(c!==2)throw Error("constant census")
}
if(checks!==66348)throw Error("census");
```

Three archive roots: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [relative boundary map correction](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61), and [adaptative codec predictors](https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83) all motivate preserving a named carry chart before quotienting its cycle information. Parmenides's [prescribed-target extension](https://github.com/eliottcassidy2000/each-problem/commit/8e023c10f75cf6fa926793dbe30f1dbd26aed0ae) asks for an actual first visit following a forced reverse comparison; that is a separate extra condition not supplied by this one-step negative-cycle witness.
