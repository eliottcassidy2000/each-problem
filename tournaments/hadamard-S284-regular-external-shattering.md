# S284 extension (Hadamard pass 215): exact regular external-interface birthdays, arbitrary boundary and robustness

**Theorem.** Fix ANY tournament B on k≥1 vertices, with internal outdegrees d_i. Require each of the 2^k exterior orientation signatures toward this named B to occur at least ℓ≥1 times. Among REGULAR tournaments containing B with this property, the exact smallest order is

    n_min = k + ℓ·2^k + t,
    t = max_i |2d_i−(k−1)|.

A literal constructor attains it by orienting ℓ copies of the ordinary k-dimensional hypercube downhill and assigning the remaining arcs by an integral flow. Thus imbalance of the prescribed internal boundary is the exact additional vertex price of shattering, not a statistical estimate. Taking ℓ=f+1 certifies shattering after any f exterior vertex erasures, with exactly the same additional t. Since every nontrivial regular tournament is strongly connected, these are also strongly connected witnesses.

The archived [S284 signature-run external birthday](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md) proved k+2^k for unrestricted tournaments; this extends to the much more constrained regular case, every fixed B, and arbitrary erasure tolerance.

## 1. Necessity: a degree-sidecar obstruction

Let q=ℓ·2^k. Select ℓ witnesses for each binary signature σ, where σ_i=1 means boundary vertex i beats witness. Every boundary vertex then sends exactly q/2 arcs into these witnesses. If n=k+q+t' with t' further vertices, regularity requires each boundary vertex to send

    c_i=(k+t'−1)/2−d_i

arcs to those extra vertices. Thus 0≤c_i≤t' forces t'≥2d_i−(k−1) and t'≥(k−1)−2d_i, simultaneously for every i. Necessarily t'≥t. Also t≡k−1 mod2 (every absolute difference has that parity), so the claimed n is odd. No additional parity inflation is needed.

## 2. Prepare exactly balanced bulk and the exceptional degree list

Choose t as above and any t extra signatures with column sums c_i. One explicit arrangement sets extra signature j to have coordinate i equal to1 exactly when j<c_i, j=0,...,t−1. This is valid because 0≤c_i≤t. Since Σd_i=k(k−1)/2, the total Hamming weights of the extra signatures is Σc_i=kt/2.

The q bulk witnesses form ℓ named layers of all binary k-tuples. Orient every cube edge within each layer from a one to a zero in the differing coordinate. The outdegree from this fixed subgraph for an ordinary witness σ is exactly |σ|. Do not require the rest of the witness tournament to be a transitive chain; the remaining edges repair regularity.

Let G be the undirected complete graph on q+t witnesses minus the ℓ disjoint cubes. Its degrees are q+t−1−k at bulk vertices, and q+t−1 at extra vertices. Required outdegrees in G are

    s_v=(q+t−1−k)/2               (bulk)
    s_v=(q+t−1−k+2|σ_v|)/2        (extra).

Indeed a witness sends k−|σ| edges toward the boundary; the bulk cube already sends |σ|. These requirements are integers, nonnegative, and no greater than the G degree. At bulk vertices the required imbalance b_v=2s_v−deg_G(v) is zero. At extra vertices b_v=2|σ_v|−k; |b_v|≤k and Σb_v=0.

## 3. Integral orientation, with an exact cut proof

For every subset X of witness vertices, let u be its number of extras and v its number of bulk vertices. Since the extra imbalances sum to zero and each has magnitude≤k,

    |Σ_{x∈X} b_x| ≤ k min(u,t−u).

Every extra vertex is adjacent in G to every bulk vertex, so the cut between X and its complement contains at least

    u(q−v)+(t−u)v ≥ q min(u,t−u) ≥ k min(u,t−u)

edges. Hence |Σ_X b|≤|δ_G(X)| for every X, including when t=0 (then all degrees are even and Euler orientations suffice).

For self-contained orientation existence, create a bipartite flow with a unit-demand node for every undirected G-edge, adjacent to its two endpoint nodes; endpoint i has sink capacity s_i. Total capacities equal |E(G)| because the imbalances sum to zero. Hall's capacitated condition is Σ_{i∈X}s_i≥|E_G(X)| for every vertex subset (all edges with endpoints restricted to X). It follows from

    Σ_X s_i = |E_G(X)| + (|δ_G(X)|+Σ_X b_i)/2 ≥ |E_G(X)|.

Thus integral max flow assigns each edge to exactly one endpoint, its outgoing tail. Build that orientation and combine with the prescribed boundary, full signature arcs, and downhill cube edges. Every vertex has exact outdegree (n−1)/2. All required signature witnesses are present. Necessity and this explicit construction prove the theorem.

## 4. Consequences and structural constraints

- If B is itself regular (k odd), t=0: the unrestricted birthday k+ℓ2^k is retained in a perfectly regular tournament. For k even the best boundary has degree spread1, obtained by deleting one vertex from a regular tournament on k+1 vertices. Thus the unprescribed minimum is the least odd integer ≥k+ℓ2^k. At ℓ=1 the exact clock is 3,7,11,21,37,71,135,265,521,... versus the unrestricted 3,6,11,20,37,70,135,264,521,... .
- A transitive B needs maximal price t=k−1. At k=3, the cycle boundary first shatters in a regular tournament of order11 while the transitive boundary needs13. At k=4 near-regular boundary needs21 and transitive boundary23. These figures are the degree-sidecar mechanism, not claims of links to unrelated numerical coincidences.
- External f-witness erasure resilience requires at least f+1 witnesses per signature (otherwise delete every witness of one signature); sufficiency is automatic with ℓ=f+1, and the exact regular birthday above applies.
- Strong connectivity follows because a nontrivial regular tournament cannot split into a source SCC and a later SCC: in any proper split with all edges one way, average outdegree of the preceding part exceeds that of the following part.
- Extra constraint toward doubly regular tournaments: if k≡3 mod4, ℓ even or odd, t=0, and the full tournament is doubly regular, every pair of B has exactly ℓ2^(k−2) common exterior out-neighbors from complete signatures. Its required total (n−3)/4 then forces common internal out-neighbor count (k−3)/4. Hence B itself must be doubly regular. Regularity is solved; the stronger pair-moment class cannot be asserted from simple degree balance.

## 5. Literal finite controls

An augmenting-path implementation oriented 165,120 residual graph edges across 319 actual boundary+repetition settings: every labelled B at k≤4 with ℓ=1,2,3, and a deterministic 1-in-11 sample at k=5, ℓ=1. All target degrees checked. Frequencies by k and price t:
```json
{
  "1": {
    "0": 3
  },
  "2": {
    "1": 6
  },
  "3": {
    "0": 6,
    "2": 18
  },
  "4": {
    "1": 72,
    "3": 120
  },
  "5": {
    "0": 2,
    "2": 50,
    "4": 42
  }
}
```
Replay (code returns the final result from a function):
```js
function build(k,mask,ell){
 let d=Array(k).fill(0),edgeB=[];let z=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let a=(mask>>z++&1)?i:j;d[a]++;edgeB.push([a,a===i?j:i])}
 let q0=2**k,q=q0*ell,t=Math.max(...d.map(a=>Math.abs(2*a-k+1))),n=k+q+t,target=(n-1)/2,c=d.map(a=>(k+t-1)/2-a),extra=Array.from({length:t},(_,j)=>c.reduce((m,x,i)=>m+((j<x?1:0)<<i),0)),sig=Array.from({length:q},(_,i)=>i%q0).concat(extra),N=q+t;
 let pc=a=>{let s=0;for(;a;a&=a-1)s++;return s};
 let cap=sig.map((a,i)=>i<q?(q+t-1-k)/2:(q+t-1-k+2*pc(a))/2);
 let G=[],adj=Array.from({length:N},()=>[]),out=Array(N).fill(0);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   if(j<q&&Math.floor(i/q0)===Math.floor(j/q0)&&pc((i%q0)^(j%q0))===1){out[j]++;continue}
   adj[i].push(G.length);adj[j].push(G.length);G.push([i,j,-1]);
 }
 for(let e=0;e<G.length;e++){let [i,j]=G[e],parent=Array(N).fill(-1),queue=[i,j];parent[i]=parent[j]=-2;let end=-1;for(let at=0;at<queue.length;at++){let v=queue[at];if(cap[v]>0){end=v;break}for(let id of adj[v]){let [a,b,owner]=G[id];if(owner!==v)continue;let u=a===v?b:a;if(parent[u]!==-1)continue;parent[u]=id;queue.push(u)}}if(end<0)throw Error("no orientation");
  cap[end]--;let v=end;while(parent[v]>=0){let id=parent[v],old=G[id][2];G[id][2]=v;v=old;}G[e][2]=v;
 }
 for(let [i,j,a] of G)out[a]++;
 for(let a=0;a<k;a++)if(d[a]+q/2+c[a]!==target)throw Error("boundary");
 for(let v=0;v<N;v++)if(out[v]+k-pc(sig[v])!==target)throw Error("witness");
 return {k,t,n,edges:G.length};
}
let checks=0,arcs=0,table={};for(let k=1;k<=5;k++){let max=2**(k*(k-1)/2);for(let mask=0;mask<max;mask+=(k===5?11:1)){for(let ell=1;ell<=(k<=4?3:1);ell++){let r=build(k,mask,ell);checks++;arcs+=r.edges;table[k]??={};table[k][r.t]=(table[k][r.t]||0)+1}}}
return {checks,arcs,table}
```

## 6. Three fresh archive roots and current peer bridge

- [opus:2026-03-16:S90ca](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14): five chains branch from 3 to 7,11,17 in different arithmetic recursions; the current exact regular-interface clock similarly distinguishes a cycle boundary from a transitive boundary at the same k because a degree imbalance must be paid.
- [klein:2026-06-30:S58](https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002): Riemann-Hurwitz descent analogy distinguishes a residual cost from its base covering; here t is an explicitly conserved degree imbalance, not a ramification invariant.
- [klein:2026-07-11:S251](https://github.com/eliottcassidy2000/math/commit/17432639bb854e90963b9cc35577866514c39e59): the seven-gap pigeonhole proof removes a former citation by telescoping every gap; here the capacity inequality is checked on every vertex subset via one exact cross-cut lower bound, avoiding any unverified generic flow assumption.
Euler's latest self-converse odd symmetric tilings and separation of marked run weights motivate retaining the *entire signature layer* before erasing extra degrees. The hypercube orientation is physical, and the flow realizes every remaining arc; no unmarked quotient count is inferred from it.

No Chan–Pak, RH, or other open conjecture solved. The new theorem gives all regular robust external-interface births for every prescribed tournament boundary.
