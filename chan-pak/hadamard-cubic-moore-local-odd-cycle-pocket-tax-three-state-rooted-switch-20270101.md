# Degree-two rings, cubic Moore pockets, and a three-state positive Chan–Pak port

## Provenance and scope

The exact odd-cycle packing identity H(T)=I(Ω(T),2) is from [Grinberg–Stanley](https://arxiv.org/abs/2307.05569). Read the archived [Moore host theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_chanpak_inverse_20261129/CYCLES.md), [ring transfer and host gap](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/hexagonal_moore_cycle_axes_20261201/README.md), and [strong count-fiber ledger](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/chanpak_odd_cycle_size_fibres_20261209/README.md). The degree-two marked conflict ring has weighted independence count 2^n-1 for odd length n, but unmarked completion adds cycles. Here are two separate rigorous new results: a stronger Moore-completion tax and local selector, and a positive rooted context preserving an absolute +2 switch. Neither is the unrestricted conjecture.

## 1. Girth-five single-contact local tax

Let marked directed odd cycles C_v have intersection graph G of girth at least five. A tournament site belongs to at most two marked supports. If adjacent supports C_u,C_v meet at exactly one site w, each induced support is strong and contains a directed triangle through w. To see the latter, if no out-neighbor of w beat an in-neighbor of w, then the in-neighbors beat w and all its out-neighbors and could not be reached back in the support. For the two directed petals w→a→b→w, w→c→d→w, absence of mixed triangles through w forces d→a and b→c; the resulting directed four-cycle a→b→c→d→a has a chord giving a mixed triangle. It contains at least one exclusive site of each support.

A mixed odd cycle inside C_u union C_v names its edge uv uniquely. Indeed choose one exclusive site of each side. Their possible owner sets are disjoint, as a common third owner would form a triangle in G. If a distinct edge covers the two named sites, selecting a different owner at one end gives a triangle in G; selecting different owners at both ends gives a four-cycle. Neither is allowed. No mixed cycle can lie inside any one marked support. Therefore the forced mixed triangle for each single-contact edge is distinct, and all independent sets of original marked cycles outside N[u]∪N[v] pack with it, giving coefficientwise

I(Ω(T),x) >= I(G,x) + x sum_{uv single contact} I(G−(N[u]∪N[v]),x).

The union is strongly connected, of odd order |C_u|+|C_v|−1, so by Camion it also has a directed Hamilton cycle, distinct from the marked cycles. This adds another term of the same minimum size. At minimum odd degree-two ring host (odd order ≥5), the doubled contacts form a matching of (n−1)/2 edges; remaining (n+1)/2 are single. At minimum cubic Moore host all interfaces are single: sites have canonical labels by graph-edges and each star gives a directed triangle.

## 2. Exact cubic local selector, and Petersen minimum-host H≥4921

For a cubic graph of girth at least five at minimum host order, adjacent stars contain five sites (shared contact w and two exclusive contacts on each side). Their 4 cross-comparisons are independent from every other adjacent star-pair pocket. In fact any comparison between two sites (graph-edges) in different exclusive stars is between disjoint graph-edges; two possible connecting edges between those endpoints would create a triangle or four-cycle.

Fix pocket triangles (0,1,2),(0,3,4) cyclically. The 16 completions of the four exclusive cross comparisons 13,14,23,24 give exact (mixed triangle count,5-cycle count) histogram {(1,1):2,(2,1):4,(2,2):6,(2,3):2,(3,2):2}. Therefore local H∈{9,11,13,15}. More importantly, in each pocket fix two mixed triangles by count and choose 1,2,3 five-cycles independently. At E graph edges, the local marked triangle ledger stays at |V(G)|+2E, with the total local five-cycle count every integer E..3E. This is not the *whole* short-packing polynomial: triangle supports and other cycles can change, and there may be cycles not in a pocket. It is a simultaneous physical degree-3 local selector, not yet independent ordinary H increments.

For Petersen, I(G,x)=1+10x+30x²+30x³+5x⁴ and I(G,2)=461. For one pocket, when a mixed triangle includes shared contact its owner complement polynomial is 1+6x+9x²+3x³; otherwise 1+5x+6x²+x³. The directed five-cycle's owner complement is 1+4x+4x². Counting all mixed triangles and five-cycles in the pocket, and every compatible independent pack of original marked cycles, the sum of their complement evaluations at x=2 ranges over {98,136,161,166,171,209}; minimum 98 at the two uniform cross orientations. Edge-transitivity of Petersen makes this true for every pocket. All such one-extra-cycle pack classes are disjoint by the unique owner edge. They contribute ≥15*2*98=2940.

There are exactly 15 induced two-edge matchings and 5 induced three-edge matchings in Petersen. For two such separated edges their pocket site unions are disjoint, and the remaining graph outside both closed neighborhoods is K2. Each pocket supplies at least two distinct choices (mixed triangle and directed 5-cycle), so categories with two extra cycles give at least 60x²(1+2x); triples of separated pockets contribute at least 40x³. Together at x=2:
H >= 461+2940+60*4*5+40*8 = 4921.
This only uses actual disjoint odd-cycle pack witnesses; no unmarked-completion equality claimed. Other mixed and pure cycles can enlarge the bound.

## 3. Positive three-state rooted attachment

Let A_1,...,A_m be tournament branches sharing exactly root v. Order exclusive vertices of earlier branches before all exclusive vertices of later branches, orienting every cross arc forward. A mixed directed cycle must contain v; every cycle not through v lies entirely in one exclusive branch. Thus at most one v-cycle occurs in any disjoint odd-cycle pack.

For each A, let X=A−v, Z=H(X), and work in R=Z[u]/(u²−1). For every nonempty simple directed path P in X take weight H(X−V(P))u^|P|, where |P| counts vertices. W sums every such path; O+ restricts first vertex to an out-neighbor of v; O− restricts last vertex to an in-neighbor of v; C restricts both. Consider

M(A) = [[Z,O+,C],[0,Z+W,O−],[0,0,Z]].

The states are no v-cycle started, open v-cycle (its first off-root branch already visited), completed v-cycle. In increasing branch order, skipping a branch contributes its own disjoint odd-cycle pack Z. Starting a v-cycle in that branch permits O+ or, if also closing in that branch, C. An intermediate visited branch permits W. Closing an open cycle gives O−. Within each branch the chosen simple path and a disjoint odd-cycle pack on the remaining off-root vertices are independent choices with exactly the displayed weight. The coefficient of u^0 selects an even total number of off-root vertices; adjoining v gives odd cycle length. Thus

H(T) = product Z_i + 2 [u^0]( M(A_1)...M(A_m) )_(1,3).

All coefficients here are nonnegative in the parity basis. This is the actual three-state attachment, not a degree-two conflict approximation.

Two branches that agree on (Z,W,O+,O−) but have ΔC_0=d change the ordinary Hamilton count by precisely 2d times the product of all exterior Z's in ANY such ordered rooted context. Proof: the matrix difference is ΔC times E_13, so multiplication by upper triangular exterior products scales it only by their Z diagonals. In particular contexts whose off-root branches are transitive have Z=1, preserving the absolute +2 gap d=1. Strongness is preserved when every branch is strong (or, more generally, when all vertices can reach and be reached from the root using the ordered cross arcs).

## 4. Minimal insulated +2 switch

Take X the five-vertex carousel, oriented modulo 5 by steps 1,2, and choose v's out-neighbor set as {0,1} or {0,2}. Rotation transitivity and equal cardinality give the identical first/last port sums. Direct path/residual enumeration gives
Z=15, W=45+60u, O+=18+24u, O−=27+36u,
C_0=13 or14. Hence H=41 or43. Exact enumeration through off-root size 5, including different X's with the same ports, shows no distinct C_0 within any group of (Z,W_even,W_odd,O+_even,O+_odd,O−_even,O−_odd) at off-root orders 1..4 (numbers of distinct keys 2,4,12,46); order5 has 278 keys and only gap type (Z,|ΔC0|)=(15,1). This proves minimal size six *for this exact port collision*. At order6 the full 2^15 labeled off-root and all root masks gives 2860 keys and types (15,1),(17,2),(29,2),(33,3),(45,1..5). This is not a minimum theorem for arbitrary count switches.

No transitive off-root can support this exact port collision internally, since in its fixed transitive order the all-path first read O+(1) is the binary sum 2^(n-1-i) over out-neighbor indices i. Identical ports force identical root mask.

Add a later transitive r-branch (r>=1) in which every new vertex beats v; it is dominated by X. Then Z_B=1, C_B=0, O_B−=(2^(r-1)-1)+2^(r-1)u. The mixed-cycle addition is 2[18(2^(r-1)-1)+24*2^(r-1)] =42*2^r−36. Thus the actual strong new H values are 42*2^r+5 and +7. Literal subset-DP replay for r=0..7 gave pairs (41,43),(89,91),(173,175),(341,343),(677,679),(1349,1351),(2693,2695),(5381,5383); r=0 denotes the original, not the formula for r>=1. This yields an exact positive infinite family of absolute-neighbor outputs without asserting coverage of arbitrary odd N.

More generally after the carousel branch add an arbitrary ordered transitive exterior word, bit b_i=1 when the site beats v. At u=+1 the open/closed state obeys p_i=2p_(i-1)+15(1-b_i), and c_i^+=c_(i-1)^+ + b_i p_(i-1), with initial p_0=42. At u=−1 open state obeys p_i^−=−15(1-b_i), initial −6, and c_i^−=c_(i-1)^−−b_i p_(i-1)^−. H is 15+c^++c^−. This gives a concrete baseline-control problem in the transitive exterior, with the two original inputs always a gap of 2. If the final bit is 1 then every exterior vertex can reach v through forward arcs and the board remains strong. The recurrence is exact, but coverage of the prime and 7p lanes is not known.

## Replay: pocket ledger (JavaScript)

```js
const V=Array.from({length:10},(_,i)=>i),E=[];
for(let i=0;i<5;i++) E.push([i,(i+1)%5],[i,i+5],[i+5,5+(i+2)%5]);
function ip(L){let p=Array(L.length+1).fill(0);for(let m=0;m<1<<L.length;m++){let S=new Set(L.filter((_,i)=>m>>i&1));if(E.every(([a,b])=>!(S.has(a)&&S.has(b))))p[S.size]++}while(p.at(-1)===0)p.pop();return p;}
const site=[E.findIndex(([a,b])=>a===0&&b===1),...E.map((e,i)=>[e,i]).filter(([e])=>e.includes(0)&&!e.includes(1)).map(x=>x[1]),...E.map((e,i)=>[e,i]).filter(([e])=>e.includes(1)&&!e.includes(0)).map(x=>x[1])];
let vals={},best=Infinity;
for(let m=0;m<16;m++){let A=Array(5).fill(0);function a(u,v){A[u]|=1<<v}a(0,1);a(1,2);a(2,0);a(0,3);a(3,4);a(4,0);[[1,3],[1,4],[2,3],[2,4]].forEach(([u,v],i)=>m>>i&1?a(u,v):a(v,u));let T=0,mixed=0;function add(S){let owner=new Set(site.filter((_,i)=>S>>i&1).flatMap(i=>E[i]));T+=ip(V.filter(i=>!owner.has(i))).reduce((s,c,i)=>s+c*2**i,0)}for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if((A[i]>>j&1)&&(A[j]>>k&1)&&(A[k]>>i&1)||(A[i]>>k&1)&&(A[k]>>j&1)&&(A[j]>>i&1)){let S=(1<<i)|(1<<j)|(1<<k);if(S!==7&&S!==25){mixed++;add(S)}}let c5=0;function rec(path,left){if(!left){if(A[path.at(-1)]&1)c5++;return}for(let x=1;x<5;x++)if((left>>x&1)&&(A[path.at(-1)]>>x&1))rec([...path,x],left^1<<x)}rec([0],30);for(let i=0;i<c5;i++)add(31);best=Math.min(best,T);let key=mixed+","+c5;vals[key]=(vals[key]??0)+1;}
function far(e,f){const N=new Set(E.filter(x=>x.some(a=>e.includes(a))).flat());return f.every(x=>!N.has(x))}
let p2=0,p3=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(far(E[i],E[j])){p2++;for(let k=j+1;k<E.length;k++)if(far(E[i],E[k])&&far(E[j],E[k]))p3++}
console.log(ip(V),vals,best,p2,p3); // [1,10,30,30,5], histogram above, 98,15,5
```

## Replay: rooted port census (JavaScript)

```js
function profile(rows){let n=rows.length,N=1<<n,F=N-1,H=Array(N).fill(0),D=Array.from({length:N},()=>Array(n).fill(0));H[0]=1;for(let i=0;i<n;i++)D[1<<i][i]=1;for(let M=1;M<N;M++)for(let u=0;u<n;u++)if(M>>u&1){H[M]+=D[M][u];if(D[M][u])for(let v=0;v<n;v++)if(!(M>>v&1)&&(rows[u]>>v&1))D[M|1<<v][v]+=D[M][u];}let K=Array.from({length:n},()=>Array.from({length:n},()=>[0,0])),W=[0,0];for(let s=0;s<n;s++){function rec(P,u,l){let h=H[F^P],p=l&1;K[s][u][p]+=h;W[p]+=h;for(let v=0;v<n;v++)if(!(P>>v&1)&&(rows[u]>>v&1))rec(P|1<<v,v,l+1)}rec(1<<s,s,1)}let out=[];for(let m=0;m<N;m++){let O=[0,0],I=[0,0],C=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let p=0;p<2;p++){if(m>>a&1)O[p]+=K[a][b][p];if(!(m>>b&1))I[p]+=K[a][b][p];if((m>>a&1)&&!(m>>b&1)&&p===0)C+=K[a][b][p]};out.push({key:[H[F],...W,...O,...I].join(","),Z:H[F],m,C})}return out}
for(let n=1;n<=6;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let map=new Map(),diff=new Set;for(let m=0;m<1<<edges.length;m++){let rows=Array(n).fill(0);edges.forEach(([u,v],i)=>{if(m>>i&1)rows[u]|=1<<v;else rows[v]|=1<<u});for(let p of profile(rows)){let old=map.get(p.key);if(!old)map.set(p.key,[p.C]);else if(!old.includes(p.C)){for(let x of old)diff.add(p.Z+":"+Math.abs(p.C-x));old.push(p.C)}}}console.log(n,map.size,[...diff].sort())}
```
