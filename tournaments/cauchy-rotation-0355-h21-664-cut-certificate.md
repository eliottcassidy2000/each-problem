# Rotation 355 — 664 exact sorted-cut charts replace the huge H=7/21 finite census

Source: [Opus March 7 S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473). The historical gap proof relied on multi-million tournament enumerations and several incomplete conflict-pattern arguments. Rotation 329 already reduced H=21 to a small strong-component cutoff. Here is a drastically smaller, explicit exact base certificate that avoids isomorphism testing and does not rely on the old full-cube results.

## Strong-component size and triangle budget
For a strong tournament on n vertices, repeated strong deletion and vertex-pancyclicity imply at least n−l+1 directed l-cycles for each odd l>=3 (keep a strong n−1 subtournament, then count one new l-cycle through the removed vertex whenever n>=l). Thus total odd cycles ≥ floor((n−1)^2/4) and H≥1+2 floor((n−1)^2/4). Any strong component with H≤21 has n<=7. If H≤21, its total odd-cycle count ≤10 even before counting disjoint packings. Therefore its triangle count is at most
10 − sum_(l=5,7,...<=n)(n−l+1).
This is the filter; no sampling or heuristic.

## Sorted score and interval-cover encoding
Label vertices in nondecreasing outdegree order d_0,...,d_(n−1). A strong tournament satisfies strict proper Landau prefix inequalities ∑_{j=0}^i d_j > binom(i+1,2), because equality would give a proper shore with no outgoing edge. Each d lies 1..n−2, sum is n(n−1)/2. Triangle count equals binom(n,3)−sum binom(d_i,2).

Let C_i=∑_{j<=i}d_j−binom(i+1,2) for cuts i=0,...,n−2. It is exactly the count of ascending arcs a→b (a<b) crossing cut i. Begin with all edges pointing downward. Every chosen ascending arc is an interval [a,b) charging one to every cut it crosses. Thus enumerate the sorted score chart by exact interval cover with prescribed integer cut capacities C_i. At the first unprocessed cut i, all remaining intervals crossing it must START at i (previous cuts already filled). Choose exactly the required number of distinct endpoints b>i, decrement their covered cut capacities, and recurse. No interval can be duplicated, and every valid orientation is obtained. This is an exact enumeration of named charts with sorted scores, not isomorphism quotienting; every strong tournament has at least one representation.

For example n7 and minimum triangle count5, the sorted degree sequence (1,1,2,3,4,5,5) has ALL six cut capacities exactly one. The upward arcs form one path of consecutive gap intervals; choosing its internal breakpoints gives precisely 2^5=32 charts. This is a literal staircase/Ferrers interval budget, not a search over 2^21 orientations.

## Exact outputs
Using only eligible score sequences and enumerating their exact interval covers gives:
| order | score charts | orientations | attainable H<=21 in these strong charts |
|---:|---:|---:|---|
|3|1|2|3|
|4|1|4|5|
|5|3|46|9,11,13,15|
|6|7|412|15,17,19|
|7|4|200|none|
Total 664 orientations. None has H=7 or H=21. The low strong factors of a general tournament therefore cannot be 7 or 21. Since H factors over SCCs and all integer factors are odd, 7 and 21 cannot occur in ANY tournament (a factorization of 21 avoiding those factors is impossible, apart from units and 3*7). This is a complete finite-to-global proof with just 664 sorted named charts, independently reproducing the historical result at the requested targets. It does not establish that every other odd integer is attainable.

## Standalone exact replay
```js
function scoreBank(n,cap=10){
 const minOther=Array.from({length:Math.floor((n-3)/2)},(_,i)=>n-(5+2*i)+1).reduce((a,b)=>a+b,0);
 let cap3=cap-minOther,all=[];
 function rec(ds,last,sum,sq){if(ds.length===n){let t=n*(n-1)*(n-2)/6-(sq-sum)/2;if(sum===n*(n-1)/2&&t<=cap3&&t>=n-2)all.push([ds,t]);return}for(let d=last;d<=n-2;d++){let k=ds.length+1,z=sum+d;if(k<n&&z<=k*(k-1)/2)continue;if(z>n*(n-1)/2)break;rec([...ds,d],d,z,sq+d*d)}}rec([],1,0,0);return all
}
function charts(d,fn){let n=d.length,res=d.slice(0,-1).map((_,i)=>d.slice(0,i+1).reduce((s,x)=>s+x,0)-i*(i+1)/2);
 function fill(k,edges){if(k===n-1){fn(edges);return}let a=res[k];function choose(j,left,P){if(left===0){for(let b of P)for(let i=k;i<b;i++)res[i]--;fill(k+1,[...edges,...P.map(v=>[k,v])]);for(let b of P)for(let i=k;i<b;i++)res[i]++;return}for(let b=j;b<n;b++){let ok=true;for(let i=k;i<b;i++){let use=1+P.filter(x=>x>i).length;if(res[i]<use){ok=false;break}}if(ok)choose(b+1,left-1,[...P,b])}}choose(k+1,a,[])}
 fill(0,[])
}
function H(n,edges){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i>j)));for(let[i,j]of edges){A[i][j]=1;A[j][i]=0}let N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])D[m|(1<<j)][j]+=D[m][i];return D[N-1].reduce((a,b)=>a+b)}
function scan(n){let rows=[],vals=new Set();for(const [d,t]of scoreBank(n)){let c=0,min=Infinity,hit=0;charts(d,e=>{c++;let h=H(n,e);min=Math.min(min,h);if(h===7||h===21)hit++;if(h<=21)vals.add(h)});rows.push({d,t,c,min,hit})}return {n,rows,vals:[...vals].sort((a,b)=>a-b)}}

for(let n=3;n<=7;n++)console.log(scan(n));
```
All counts are elementary integers; H computed by subset path DP. No floating interpolation or external libraries. A strong tournament of H<=21 cannot evade any filter by the proved cycle bound. The exact score list and per-chart minimum are emitted in the replay.

Retrieval: S33 safe strong deletion; S39 complementary triangle conflict obstruction; S35c10 signed residual. Peer Hadamard's labelled carry/cylinder compiler uses a similar first-unfilled-address rule; here actual cut capacity rather than a score heuristic reconstructs every possible orientation. The sharp minimal-order spectrum beyond these target values remains separate.
