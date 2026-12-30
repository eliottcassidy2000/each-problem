# S614: two-hexagon root exclusion at the 22/23 planar unit-distance frontier

The archive [S614](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56531-L56539) correctly preserved the old 60≤u(22)≤61 frontier. The later primary preprint [Kenneth Moore, Unit-distance constructions and small planar maxima, Theorem 1.3](https://hexagonmath.org/pdf/2612.05573v1#page=3) reports exact computer-assisted u(22..28)=60,64,68,72,76,81,85, independently verifying 22..24. Use [Alexeev–Mixon–Parshall, Table 1](https://arxiv.org/html/2412.11914v2#S1) for u(0..21)=0,0,1,3,5,7,9,12,14,18,20,23,27,30,33,37,41,43,46,50,54,57. In particular u(9)=18, not17. The deductions below depend on these exact reported maxima; we do not reprove Moore's full enumeration.

**Root slack ledger.** Around a vertex of degree d, its unit-circle neighbors form components that are paths of at most five vertices or full regular hexagons (edges occur exactly at ±60°). If p is the number of path components (isolates included), the neighbor graph has d−p edges. Each nonneighbor has at most two contacts with the unit-circle neighbors because two distinct unit circles intersect in at most two points. Put k=n−1−d, let w be the total missing contacts relative to 2k, and let m_out be the number of outside edges. Then exactly
   m=2(n−1)+u(k)−[p+w+u(k)−m_out].
All bracket terms are nonnegative. The initial degree caps for extremizers n22..28 are 12,12,12,12,13,13,13 (the first uses u9=18). At n22,d12 and n23,d12, the bracket is zero: exactly two full hexagons and every outside vertex double-contact. Outside graph would have 9 vertices/18 edges or 10/20, respectively. At n24,d12 the slack is one: p≤1, but d=12 and each noncycle path has at most five vertices, so p=0 and there are again two full hexagons. If w=0 the outside 11-vertex graph needs at least22 edges.

**Two-hexagon exclusion.** None of these three fully double-contact outside graphs exists. Therefore extremal planar UDGs of orders 22 and 23 have maximum degree ≤11, and at order24 a degree12 root must have precisely one missing outside double-contact and 23 outside edges.

Proof of the exclusion: normalize the two hexagons to H and zH, H={ζ^j:j=0..5}, ζ=e^(iπ/3), |z|=1,z∉H. Every outside point with two contacts is the sum of its two distinct unit neighbors: the two circle intersections are the center and that sum (coincident in the antipodal case). Apart from center and unit points, the possible sums lie in a list of 48 points a+bz: 36 cross sums (a,b)∈H×H plus 12 pure sums ((1+ζ)H,0) and (0,(1+ζ)H). The remaining within-hexagon pair sums lie at the center or on a hexagon.

For a difference a+bz between two candidates, a,b∈Z[ζ], put h=conj(a)b, H₀=N(h), T=1−N(a)−N(b). If H₀=0 the distance is independent of z. Otherwise an additional unit edge requires z=(T±i√(4H₀−T²))/(2h), provided the radicand is nonnegative. Thus finitely many exceptional rotations suffice, with no approximations. At all other rotations candidate edges coming from identically unit distances form C₆□C₆ on the 36 cross pairs and isolated pure points. Any subset of fewer than 36 vertices has fewer than twice its size in edges (a connected 4-regular graph has a nonempty boundary on a proper nonempty subset). Even candidate collisions only require choosing distinct representatives, so cannot improve this count.

At exceptional angles use exact integer Eisenstein arithmetic. For a test of |a+bz|²=t, let c+dζ=conj(a)b·conj(h). The condition is
   T(2c+d)−2H₀(t−N(a)−N(b)) = ±d√(3(4H₀−T²)).
If the radicand is not square, both the integer side and d must vanish. This exactly checks edges (t=1), center and coincidences (t=0), unit points (t=1), and excluded rotations in H.

The exact enumeration has 1,548 angle occurrences, 252 after rejecting z∈H (occurrences, not necessarily distinct angles). Remove center/unit candidates and duplicate locations. The distinct labelled 2-core graphs number12, each on36 vertices. Independent replay finds no 9-subset with ≥18 edges (minimum degree4 since u8=14), no 10-subset with ≥20 edges (minimum degree2 since u9=18), and no 11-subset with ≥22 edges (minimum degree2 since u10=20). Deleting any vertex from one of those hypothetical subsets proves the specified minimum degrees. These minima are also safe for the 2-core restriction. The search recursively enumerates increasing subsets, pruning by individual attainable degree, and by the valid upper sum of the r largest values 2d_S(v)+min(r−1,d_C(v)) for r still-unselected vertices. Twice the current selected edge count plus this sum is an upper bound on twice the final edge count.

Executable exact replay (integer arithmetic except corrected small-square test; all angle equality comparisons exact):
```js
const R=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]],con=a=>[a[0]+a[1],-a[1]],norm=a=>a[0]**2+a[0]*a[1]+a[1]**2,Z=[0,0];
let P=[];for(let i=0;i<6;i++){let A=add(R[i],R[(i+1)%6]);P.push([A,Z],[Z,A])}for(let a of R)for(let b of R)P.push([a,b]);
let cases=[];for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let a=sub(P[i][0],P[j][0]),b=sub(P[i][1],P[j][1]),h=mul(con(a),b),H=norm(h),T=1-norm(a)-norm(b),D=4*H-T*T;if(H&&D>=0)for(let s of [1,-1])cases.push({h,H,T,D,s})}
function eq(a,b,tar,w){let H0=norm(a)+norm(b),h0=mul(con(a),b),[c,d]=mul(h0,con(w.h));let rhs=w.T*(2*c+d)-2*w.H*(tar-H0);let z=3*w.D,r=Math.round(Math.sqrt(z));if(r*r===z)return rhs===w.s*d*r;return d===0&&rhs===0}
function dw(p,q,tar,w){return eq(sub(p[0],q[0]),sub(p[1],q[1]),tar,w)}
let gs=new Map(),nhex=0;
for(let w of cases){if(R.some(r=>eq(r,[-1,0],0,w)))continue;nhex++;let Q=[];for(let p of P)if(!eq(...p,0,w)&&!eq(...p,1,w)&&!Q.some(q=>dw(p,q,0,w)))Q.push(p);
let A=Array.from({length:Q.length},()=>[]);for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(dw(Q[i],Q[j],1,w)){A[i].push(j);A[j].push(i)}
let live=new Set(A.map((_,i)=>i));let ch=true;while(ch){ch=false;for(let i of live)if(A[i].filter(j=>live.has(j)).length<2){live.delete(i);ch=true}}
let ids=[...live],key=ids.map(i=>A[i].filter(j=>live.has(j)).map(j=>ids.indexOf(j)).join(",")).join(";");if(!gs.has(key))gs.set(key,{w,ids,A})}
if(cases.length!==1548||nhex!==252||gs.size!==12)throw Error("angles");
let pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
for(let [n0,T,minD] of [[9,18,4],[10,20,2],[11,22,2]])for(let g of gs.values()){
let ids=g.ids,ord=[...ids].sort((a,b)=>g.A[b].filter(j=>ids.includes(j)).length-g.A[a].filter(j=>ids.includes(j)).length),n=ord.length,A=ord.map(i=>g.A[i].map(j=>ord.indexOf(j)).filter(j=>j>=0)),nodes=0;
if(n!==36)throw Error("core");
let adj=A.map(l=>l.reduce((a,i)=>a|(1n<<BigInt(i)),0n)),all=(1n<<BigInt(n))-1n;
function dfs(S,C,k,e){nodes++;if(k===n0)return e>=T;let r=n0-k;if(pop(C)<r)return false;
let vals=[];for(let x=C;x;x&=x-1n){let b=x&-x,i=b.toString(2).length-1;vals.push(2*pop(adj[i]&S)+Math.min(r-1,pop(adj[i]&C)))}
vals.sort((a,b)=>b-a);if(2*e+vals.slice(0,r).reduce((a,b)=>a+b,0)<2*T)return false;
for(let x=S;x;x&=x-1n){let i=(x&-x).toString(2).length-1;if(pop(adj[i]&S)+Math.min(r,pop(adj[i]&C))<minD)return false}
for(let x=C;x;){let b=x&-x,i=b.toString(2).length-1;x^=b;C^=b;let ds=pop(adj[i]&S);if(ds+Math.min(r-1,pop(adj[i]&C))>=minD&&dfs(S|b,C,k+1,e+ds))return true;if(pop(C)<r)break}return false}
if(dfs(0n,all,0,0))throw Error("target");console.log(n0,nodes);
}
```
Two independent implementations, different search orders and candidate-peeling logic, agree on all three exclusions. Root 10/20 search node totals per graph: 2789,2988,2914,2815,2883,2855,303,281,277,273,274,279. Independent root 9/18 totals 592 repeated6,85 repeated6; 11/22 totals 5503,5518,5518,5518,5545,5530,370,350,350,350,350,350. These are execution counts, not candidate counts.

**Further deletion guards.** For the set S of k vertices of degree δ, e(S)≤kδ−u(n)+u(n−k). It implies: n22 at most two degree3 vertices, independent; n28 at most one degree4 vertex; n23 degree4 induced graph either a matching or one P3 plus isolates; n24/25/26 degree4 shore independent; n27 degree5 shore girth≥6. The root ledger at n22,d11 forces at least one full hexagon, and n26/27,d13 forces two full hexagons plus one isolated neighbor. These deductions use the correct u9=18.

This advances the archive by exact degree/geometry exclusions rather than merely reporting that the old maximum is now solved. It does not classify all extremizers, prove u(29), or settle the asymptotic unit-distance problem.

[Reviewed proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/08c85223b54722178047ebe171a64e24c1bd4411).
