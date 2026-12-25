# S116k4 transfer 675: a sharp 45-triangle completion bound for a Petersen triangle bank

Source [S116k4](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17) computes I(Petersen,z)=1+10z+30z²+30z³+5z⁴, I(Petersen,2)=461, but leaves its conflict-graph status speculative. It also incorrectly identifies every Kneser independent set with a star (pairwise intersecting families need not have common intersection: e.g. the three pairs of a triangle). Preserve the chosen cycles before reading the full conflict graph.

## Selected Petersen is possible, full Petersen is impossible

Take P=Kneser(5,2), with vertices the ten 2-subsets and 15 edges between disjoint pairs. Use each physical edge e of P as a tournament site. At each vertex v of P orient its three incident edge-sites as a directed triangle T_v. These ten directives are simultaneously possible: no pair of physical sites lies in two stars. Complete all other arcs arbitrarily. Their selected triangle intersection graph is precisely P.

Conversely any set of ten directed triangles with induced intersection graph P uses exactly this carrier. No physical site can belong to three of the selected triangles (would make a 3-cycle in P). Each triangle has three disjoint neighbors whose intersections within it need three different sites. Thus each of its three sites is used by exactly one neighbor, intersections are singletons, and the union has exactly 15 sites, one per edge of P. This remains true inside any larger tournament.

In the *full* odd-cycle conflict graph, a proper directed odd cycle C of length≥5 contains a directed triangle inside its vertices (take any shortest directed cycle in its induced subtournament; a chord would shorten it if longer than 3). That triangle conflicts with C, and any of its other neighbors would also meet C, contrary to triangle-free conflict graph. So a full conflict graph equal to Petersen would force all ten cycles to be triangles, since its minimum degree is 3. But each pair of touching selected triangles forces an additional directed triangle on their union. For example v→a→b→v, v→c→d→v: either a→d or c→b gives a third triangle immediately, otherwise d→a,b→c form the directed four-cycle a→b→c→d→a and its chord gives a triangle. Hence P is impossible as a full conflict graph.

## Exactly 45 triangles are needed on the canonical 15-site carrier

The actual minimum among every tournament completion of this marked bank is **45 directed triangles**, so 35 must be unselected.

For S a set of k physical sites (edges of P), define b(S)=#vertices of P whose three incident edges meet both S and its complement. Each such selected directed triangle supplies one outgoing and one incoming arc to the cut, and these arcs are distinct across the triangles. With d_1≤...≤d_15 the sorted outdegrees of the completed tournament, consider the k smallest-score sites. This gives
Σ_(i≤k)d_i ≥ binom(k,2)+b_k,  b_k=min_(|S|=k)b(S).
For P the complete exact cut profile b_k, k=0..15, is
(0,2,3,3,4,4,5,5,5,5,4,4,3,3,2,0).
One can verify by enumerating all 2^15 masks, counting the split stars (see replay). The successive differences of L_k=binom(k,2)+b_k form the already increasing list
d*=(2,2,2,4,4,6,6,7,8,8,10,10,12,12,12).
It sums to 105, so every sorted degree vector is majorized by d*. In detail, if Q_k=Σ_(i≤k)(d_i−d*_i)≥0 then summation by parts gives Σ(d_i²−d*_i²)=−Σ_(k<15)Q_k[(d_(k+1)+d*_(k+1))−(d_k+d*_k)]≤0. Therefore the counting identity c₃=binom(15,3)−Σ binom(d_i,2) gives c₃≥455−410=45.

The bound is attained: using lexicographic order on Petersen vertices as 2-subsets of {0,1,2,3,4}, enumerate disjoint pairs in lexicographic order on the index pairs; these are physical sites 0..14. Take row out-neighbor masks
[10498,8196,8481,24999,8591,29075,28863,24839,66,26111,23039,29694,25503,1280,8471]
with selected physical triples
[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[6,9,12],[3,10,13],[4,7,14],[0,11,14],[1,8,13],[2,5,12]].
All ten stars are cyclic, the matrix is a tournament, and the outdegree multiset is d*. The induced tournament is strong because the selected directed cycles have connected overlap graph. Hence the sharp minimum holds in the strong class as well. This particular completion has H=3,444,547 by direct subset/last Hamilton DP, not a claim of Hamilton optimality.

## A universal Hamilton lower bound from unavoidable new cycles

Every completion (even inside a larger tournament) has H≥2991, not merely I(P,2)=461.

For e=uv in P let U_e be the five sites in T_u∪T_v. There is at least one extra triangle on U_e. The local 16 orientations of the four unspecified cross arcs have this stronger property: either there is a new triangle containing the intersection site e, or at least two new triangles avoiding it. This follows by checking four binary arcs; alternatively if both candidate central triangles are absent then d→a,b→c, and checking the remaining two chords of the four-cycle gives at least two directed triangles on the four leaves. Extra triangles on U_e and U_f for e≠f cannot coincide: for adjacent e,f the common sites are just the three of the shared selected star, while for disjoint e,f at most one edge connects their two endpoint sets (triangle- and four-cycle-free P). Thus mark separate extra pools.

A central extra triangle touches exactly four selected triangles, and each of the four choices has remaining selected independence polynomial evaluated at 2 equal to 73. A noncentral extra triangle touches five, and all four possible leaf triples have remaining value 43. Hence the contributions from one extra pool are at least min(2·73,4·43)=146. Use only packs containing selected triangles and exactly one chosen extra triangle per marked pool; omitted packs are positive under fugacity 2. Further, there are exactly fifteen pairs and five triples of mutually disjoint U_e. For each such pair/triple, minimize the positive pack sum over the ten relaxed local options (one of four central triangles, or any two of four noncentral). All fifteen pair minima are 20, all five triple minima 8, by the short exact code below. Bounds are valid even if local options cannot be chosen independently. Different sets of extra pools give disjoint pack families. By the standard odd-cycle packing identity for tournaments H=I(Ω,2), we obtain
H≥461+15·146+15·20+5·8=2991.
This lower bound is not asserted sharp for H. It proves the Petersen polynomial's 461 is not the Hamilton count of a tournament carrying these ten selected triangles. Realization of 461 by another board is a separate question.

## Exact replay for the cut profile, pack lower bound and witness

```js
let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push((1<<i)|(1<<j));
let es=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j]))es.push([i,j]);
let tri=V.map((_,i)=>es.map((e,j)=>e.includes(i)?j:-1).filter(j=>j>=0));
let masks=tri.map(T=>T.reduce((m,x)=>m|1<<x,0)),bc=Array(16).fill(999);
for(let m=0;m<1<<15;m++){let k=m.toString(2).replace(/0/g,"").length;
 let b=masks.filter(t=>(m&t)!==0&&(m&t)!==t).length;bc[k]=Math.min(bc[k],b)}
let ds=bc.slice(1).map((b,i)=>i+b-bc[i]);console.log(bc,ds,455-ds.reduce((s,d)=>s+d*(d-1)/2,0));
let B=[10498,8196,8481,24999,8591,29075,28863,24839,66,26111,23039,29694,25503,1280,8471];
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)if(((B[i]>>j&1)+(B[j]>>i&1))!==1)throw Error("orientation");
for(let [i,j,k] of tri)if(!((B[i]>>j&1)&&(B[j]>>k&1)&&(B[k]>>i&1)||(B[j]>>i&1)&&(B[k]>>j&1)&&(B[i]>>k&1)))throw Error("star");
let scores=B.map(x=>x.toString(2).replace(/0/g,"").length).sort((a,b)=>a-b);
if(scores.join()!=ds.join())throw Error("scores");
let I=Array(1024).fill(0);
for(let m=0;m<1024;m++)if(es.every(([i,j])=>!((m>>i&1)&&(m>>j&1)))){
 let k=m.toString(2).replace(/0/g,"").length;
 for(let n=m;n<1024;n=(n+1)|m)I[n]+=2**k
}
let U=es.map(e=>es.map((f,i)=>f.some(x=>e.includes(x))?i:-1).filter(i=>i>=0));
function cover(T){let m=0;for(let i of T)for(let v of es[i])m|=1<<v;return m}
let options=U.map((A,e)=>{
 let [u,v]=es[e],p=A.filter(i=>i!==e&&es[i].includes(u)),q=A.filter(i=>i!==e&&es[i].includes(v)),R=[];
 for(let x of p)for(let y of q)R.push([cover([e,x,y])]);
 let f=[...p,...q],nr=f.map((_,i)=>cover(f.filter((_,j)=>j!==i)));
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)R.push([nr[i],nr[j]]);
 return R
});
function value(ind){
 let best=Infinity;
 function go(k,cm){if(k===ind.length){let cost=0;
  function sc(i,m){if(i===cm.length){cost+=I[1023^m];return}for(let a of cm[i])sc(i+1,m|a)}
  sc(0,0);best=Math.min(best,cost*2**ind.length);return}
  for(let C of options[ind[k]])go(k+1,[...cm,C]);
 }go(0,[]);return best
}
let sums=[0,0,0,0],counts=[0,0,0,0];
function rec(a,i){if(a.length){sums[a.length]+=value(a);counts[a.length]++}
 if(a.length===3)return;
 for(let j=i;j<15;j++)if(a.every(k=>U[k].every(x=>!U[j].includes(x))))rec([...a,j],j+1)
}rec([],0);console.log({I:I[1023],sums,counts,total:I[1023]+sums.reduce((a,b)=>a+b)});
```

## Bridges
- [Petersen corner conflicts](https://github.com/eliottcassidy2000/math/commit/162196874e098114ea0aa3d70aaa988e384f3584) mark actual cycle corners; here mark actual edge-sites, not an arbitrary graph with the same polynomial.
- [Petersen planar-repair line graph](https://github.com/eliottcassidy2000/math/commit/c178c8b2b45bdf0145d1156782e6cd0938cd4167) supplies a different graph on the same 15 edges; this cut profile uses physical stars rather than repair adjacency.
- [Anti-conflict complement and determinacy](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a) separates the two homes of graph data. Our completed triangle stock is not determined by the selected conflict graph alone, but its minimum is sharp.
- [Peer Singer-line orientation decoder](https://github.com/eliottcassidy2000/each-problem/commit/49236d27f41357c5b9f04f20938b65e4baf56d2c) independently orients named lines; here orient named stars with no repeated site pair, then charge the unavoidable extra triangles. The [hidden-mixed-direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivates retaining the physical cut carrier.
Neither Moore-57 nor an unrestricted Hamilton spectrum theorem follows.
