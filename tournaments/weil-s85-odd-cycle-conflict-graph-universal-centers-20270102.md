# Odd-cycle conflict graph: universal component centers and exact triangle-free classification

AI-assisted archival continuation, [S85](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a), actual duplicate broadcast receipts read. The archive compares path independence polynomials (Jacobsthal fugacity 2) with tournament odd-cycle conflict graphs. The latter have much stronger physical restrictions: a path with three or more vertices cannot occur as the entire conflict graph. Merely equaling a Jacobsthal number at fugacity 2 does not identify the conflict graph. In contrast, every sufficiently large strong tournament has a clique of three in its odd-cycle conflict graph; the bare K3 cannot be the whole graph as shown below.

## Elementary structural facts
Let Omega(T) have one vertex per simple directed odd cycle of length at least 3, adjacency by physical vertex intersection. Each nontrivial strongly connected component S of T contributes exactly one connected component of Omega, and that component has a universal vertex (indeed a directed cycle of length |S| when odd, |S|-1 when even).

Proof of the needed pancyclic fact: a strong tournament has a directed triangle, since otherwise its orientation is transitive. Given a directed cycle C=(v_0,...,v_(k-1)) of length k<|S|, if an outside vertex has mixed contacts with C, some cyclic consecutive pair has v_i→x→v_(i+1); insert x. Otherwise all outside vertices either dominate C or are dominated by C. Both classes are nonempty by strong connectivity, and there must be an arc a→b from the dominated to the dominating class, since otherwise the dominated class cannot exit. Replace v_(i+1) by a,b along the cycle, using v_i→a→b→v_(i+2). This yields a cycle of length k+1. Induct. The cycle of largest odd length omits at most one vertex, so intersects every odd cycle in S and is universal. No cycle meets different SCCs, proving the component claim.

Each vertex of a strong tournament lies in a directed triangle: if v has no triangle, all edges between its in-shore and out-shore go from in to out. Both shores are nonempty, so no path from out reaches v or in, contradiction.

## Triangle-free and path classification
Omega(T) is triangle-free iff every SCC has size 1,3,4. If a strong SCC has >=5 vertices, take a directed 5-cycle. Its induced five-site tournament is strong; since each vertex is in a directed triangle there are at least two distinct triangles in that card. They intersect each other and the 5-cycle, yielding K3 in Omega. Conversely on a cyclic triple there is only one odd cycle. A strong four-site tournament has scores 1,1,2,2 (strong forces all scores in {1,2}, sum6) and exactly 4-sum binom(d,2)=2 directed triangles; these intersect. Its Omega is K2. Therefore any triangle-free Omega is a disjoint union of isolated vertices and edges. In particular the whole Omega can be a (possibly empty) path graph only P0, P1, P2. A connected K3 is also impossible as the whole Omega: a strong size>=5 SCC includes a five-card with at least 3 triangles (strong scores on 5 are 1..3, sum10, sum binom(d,2)<=7, hence >=3 triangles; sharper score sum maximum is 7), plus the 5-cycle. This last bound uses maximizing convex square sum with bounded integer scores, attained in the relaxed score multiset (1,1,2,3,3).

The universal vertex also quantifies every larger induced star: for r>=2, Omega has an induced K_(1,r) iff some strong SCC contains r mutually vertex-disjoint odd cycles. Necessity follows because all leaves lie in the same SCC and are disjoint; sufficiency uses the universal largest odd cycle, necessarily different from the leaves since it meets all of them. In particular claw-free iff every SCC's odd-cycle packing number is at most 2. For r=1 one needs two distinct intersecting cycles, so the theorem is stated for r>=2.

## Exact Hamilton counts and labeled enumeration in the triangle-free stratum
With a cyclic triples and b strong four-site SCCs, H(T)=3^a 5^b by OCF and multiplicativity. There are 2 labeled cyclic triples, and 24 strong four-site tournaments (choose marked directed triangle and mixed contacts to remaining vertex: 4*2*6=48, each board counted twice). SCCs form a unique ordinal chain. Thus the multivariate EGF is
```
sum_T x^n/n! u^a v^b = 1/(1-x-u*x^3/3-v*x^4).
```
The exact numbers for n=1..6 are 1,2,8,64,480,3920. The empty, one-vertex and two-vertex path Omega strata respectively have EGFs 1/(1-x), (x^3/3)/(1-x)^2, x^4/(1-x)^2. 3^a5^b is a uniquely decodable count in this restricted stratum by prime factorization (not all boards with that H must have triangle-free Omega).

Maximum H in this stratum on n=4q+r sites is obtained by maximizing 3^a5^b over 3a+4b<=n. Since 5^3>3^4, a<=3 suffices. For q large enough for all displayed blocks:
r=0: 5^q; r=1: 27*5^(q-2) (q>=2, otherwise 5^q); r=2: 9*5^(q-1) (q>=1, otherwise 1); r=3: 3*5^q. Unique count-maximizing pair (a,b) in each case. This is exact within the triangle-free conflict-graph stratum, not a universal Hamilton maximum or Chan–Pak construction.

## Replay
The actual JS census below checks all labeled boards n1..6 plus 256 deterministic order7 samples, total 34123. Each SCC with odd cycles was checked to have a universal odd cycle of the claimed length, as well as the full triangle-free criterion and small-cyclic-card counts.
```js
let totals=[],checks=0;
for(let n=1;n<=7;n++){
let E=Array.from({length:n},()=>Array(n).fill(-1)),m=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E[i][j]=E[j][i]=m++;
let cy=[];
function dfs(a,used,p){
 if(p.length>=3&&p.length%2){
  let mask=0,req=0;
  for(let i=0;i<p.length;i++){let x=p[i],y=p[(i+1)%p.length];mask|=1<<E[x][y];if(x<y)req|=1<<E[x][y]}
  cy.push({used,mask,req,len:p.length})
 }
 for(let b=a+1;b<n;b++)if(!(used>>b&1))dfs(a,used|1<<b,p.concat(b))
}
for(let a=0;a<n;a++)dfs(a,1<<a,[a]);
let lim=n<=6?2**m:256,tf=0,pc=0;
for(let q=0;q<lim;q++){
 let b=n<=6?q:(q*7919)&((1<<m)-1),A=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(b>>E[i][j]&1)A[i]|=1<<j;else A[j]|=1<<i}
 let R=A.map((a,i)=>a|(1<<i));
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]>>k&1)R[i]|=R[k];
 let scc=[],used=0;
 for(let i=0;i<n;i++)if(!(used>>i&1)){let u=0;for(let j=0;j<n;j++)if(R[i]>>j&1&&R[j]>>i&1)u|=1<<j;used|=u;scc.push(u)}
 let cycles=cy.filter(c=>(b&c.mask)===c.req),trianglefree=true;
 for(let i=0;i<cycles.length;i++)for(let j=i+1;j<cycles.length;j++)
  if(cycles[i].used&cycles[j].used)for(let k=j+1;k<cycles.length;k++)
   if((cycles[i].used&cycles[k].used)&&(cycles[j].used&cycles[k].used)){trianglefree=false;break}
 let small=true;
 for(let u of scc){
  let size=0;for(let v=u;v;v&=v-1)size++;
  if(size<3)continue;if(size>4)small=false;
  let local=cycles.filter(c=>(u&c.used)===c.used);
  let uni=local.find(c=>c.len===size-(size%2===0?1:0));
  if(!uni||!local.every(c=>c.used&uni.used))throw Error("univ");
  if(size===3&&local.length!==1||size===4&&local.length!==2)throw Error("small");
 }
 if(trianglefree!==small)throw Error("tri");
 if(trianglefree)tf++;
 if(cycles.length===0||cycles.length===1||cycles.length===2&&(cycles[0].used&cycles[1].used))pc++;
 checks++;
}
totals.push({n,lim,tf,pc})
}
if(checks!==34123)throw Error("count");
```
The three lenses are [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Peer connected-block positivity and two-endpoint named cycle packing motivated the component analysis, not a new claim about arbitrary independence graphs.
