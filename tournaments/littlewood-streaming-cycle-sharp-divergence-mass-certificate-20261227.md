# The optimal one-sided streaming cycle certificate from divergence and total mass

Transfer 897/5413, index 633, [Opus March 19 S92b](https://github.com/eliottcassidy2000/math/commit/869ce0a81061eaa16a5c12badba41a0d4d22ac62). Source includes the 505-line prototype and 152-line recorded demo. The [unrestricted state bound](https://github.com/eliottcassidy2000/each-problem/commit/ce41f51f451877aa09f20a6cb694f8981f0250dd) rules out exact detection from score summaries. The correct next objective for such summaries is a sharp **one-sided** certificate, rather than guessing a confidence threshold.

Let a loopless finite directed weighted graph have n named vertices (including possible isolates), nonnegative arc weights, total arc mass M, and divergence b_i=out-mass−in-mass. Zero-weight arcs are absent. Parallel edges may be aggregated. Write D=Σ max(b_i,0), b^↓ sorted decreasing, and

G(b)=Σ_{k=1}^{n−1} Σ_{i=1}^k b^↓_i = (1/2)Σ_{i<j}|b_i−b_j|.

The latter equality follows by expanding the ordered differences and Σb_i=0. It is the unnormalized Gini dispersion of the flow imbalance.

## Exact feasibility theorem

For a prescribed real divergence vector b with zero sum and total mass M, a DAG realizing them exists **iff D≤M≤G(b)**. For integer b and M the same equivalence holds with integer edge weights. No exact statement is made for *simple unweighted* digraph realization, where unit capacities impose additional constraints.

Necessity: D≤M by counting positive outgoing excess. In any topological order v_1,…,v_n of a DAG, prefix divergence equals the sum of forward arc weights crossing that prefix. Every arc crosses at least one prefix. Therefore

M≤Σ_{k=1}^{n−1}Σ_{i≤k}b_{v_i}≤Σ_{k=1}^{n−1}Σ_{i≤k}b^↓_i.

The final inequality holds termwise (or by the rearrangement inequality). Sufficiency: choose the decreasing order of b and send D units of flow directly from positive to negative sites, obtaining a DAG of mass D. Also put on adjacent forward arcs weights equal to the prefix divergences. The latter are nonnegative, have divergence b, and have total mass G(b). Convex interpolation yields any intermediate real mass. For integer interpolation, match each positive unit to a negative unit, both sorted by site. Every matched pair i<j can be routed along the adjacent chain with length j−i or along a forward path of any integral length 1,…,j−i. The sum of all the maximum lengths is G(b); greedily shortening these paths makes every intermediate integer mass. Aggregate parallel arcs if desired.

Hence **if M>G(b), the actual graph has a directed cycle.** No detector given only (b,M) can safely certify a cycle in a summary with D≤M≤G(b), since an acyclic realization exists. This is precisely the sharp limit of this scalar/score read, not the full additional per-vertex incidence counts. At b=0 any nonempty flow is cyclic; the certificate also covers a genuine region of nonzero b. It retains physical named divergences even though the final inequality only needs their multiset.

A quantitative extension: for any way of deleting a nonnegative circulation to leave a DAG, removed arc mass≥(M−G(b))_+, since the circulation has zero divergence. Such deletions exist by successively subtracting the minimum weight along a directed cycle until the support is acyclic. For every admissible b and real M>G(b) the lower bound can be attained by some graph: take the maximum-mass chain realization and add a directed cycle of mass M−G(b). A two-cycle works for n≥2; if antiparallel arcs are prohibited, use the first three ordered sites with two forward adjacent arcs and a backward span on n≥3. Removing just the added circulation restores the chain. This is an extremum among graphs with the summary, not a claim of minimum feedback *arc count*. Cycle circulation mass and deleting an arbitrary set of edges that changes divergence are different objectives.

## O(1) exact integer updates, O(n) live buckets

For unit-mass stream inserts u→v, increase b_u by 1, decrease b_v by 1, and increment M. Let H(t)=#{i:b_i≤t}. When increasing an individual b_i=t to t+1, the change in 2G is 2H(t)−n−1. For a decrease t→t−1 it is n−1−2H(t−1). These follow by counting the other points on each side. Apply the increments sequentially, including the intermediate total divergence +1; the absolute-difference definition of G applies even to that intermediate vector.

Store the named b_i and, for each *occupied* integer bucket t, its multiplicity c_t and upper rank H(t). For an increment from t to t+1:
- increase 2G by 2H(t)−n−1;
- move one count to t+1, whose upper rank is unchanged if occupied, or the old H(t) if new;
- decrease H(t) by one, deleting that bucket if empty.

For a decrement to t−1, H(t−1)=H(t)−c_t if unoccupied (there is no intermediate integer). Increase 2G by n−1−2H(t−1); the destination upper rank increases by one, and the source rank stays unchanged. Delete an empty bucket. At every step there are at most n buckets. Thus an ordinary hash-table implementation uses O(1) expected dictionary operations per edge and O(n) words (integer sizes O(log(m+n)) for m unit insertions). No input graph, transitive closure, or historical suspect list is necessary. Arbitrary positive real edge increments can instead use a balanced order-statistic tree augmented with subtree sums in O(log n) rank operations. This is a sound trigger only; false negatives remain inevitable. Fixed n or a known finite universe is assumed; no unknown-vertex or window-expiry protocol is implied.

## Exact replay

Enumerated every named zero-sum vector b∈[-2,2]^n at n=2,…,6: 2,241 vectors and 21,701 integer (b,M) DAG constructions, independently checked by closure and recomputation of divergence. The sparse-bucket implementation below was tested on 39,000 deterministic pseudorandom insertions at n=2,…,40 against the direct pairwise Gini formula and all occupied ranks. A second dense-threshold-map control also passed 39,000 updates.

```js
function G(b){let s=0;for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)s+=Math.abs(b[i]-b[j]);return s/2}
function paths(b){let a=b.map((x,i)=>[x,i]).sort((x,y)=>y[0]-x[0]),pos=[],neg=[];a.forEach(([x,i],k)=>{for(let j=0;j<x;j++)pos.push(k);for(let j=0;j< -x;j++)neg.push(k)});return {a,P:pos.map((x,k)=>[x,neg[k]])}}
function make(b,m){let {a,P}=paths(b),D=P.length,rem=m-D,edges=[];for(let [i,j] of P){let k=Math.min(rem,j-i-1);rem-=k;for(let l=0;l<k;l++)edges.push([a[i+l][1],a[i+l+1][1]]);edges.push([a[i+k][1],a[j][1]])}if(rem)throw Error("length");return edges}
function verify(b,ed,m){let d=Array(b.length).fill(0),A=Array(b.length).fill(0);for(let [i,j] of ed){d[i]++;d[j]--;A[i]|=1<<j}for(let k=0;k<b.length;k++)for(let i=0;i<b.length;i++)if(A[i]>>k&1)A[i]|=A[k];if(ed.length!==m||d.some((x,i)=>x!==b[i])||A.some((x,i)=>x>>i&1))throw Error("construction")}
function monitor(n){let b=Array(n).fill(0),H=new Map,F2=0;let read=t=>H.get(t)??(t>=0?n:0);return {b,step(i,j){let t=b[i],h=read(t);F2+=2*h-n-1;H.set(t,h-1);b[i]++;t=b[j];h=read(t-1);F2+=n-1-2*h;H.set(t-1,h+1);b[j]--;return F2/2}}}

function monitorSparse(n){let b=Array(n).fill(0),B=new Map([[0,{c:n,h:n}]]),F2=0;function move(i,dir){let t=b[i],g=B.get(t),T=t+dir,f=B.get(T);if(dir===1){F2+=2*g.h-n-1;if(f)f.c++;else B.set(T,{c:1,h:g.h});g.h--}else{let below=f?f.h:g.h-g.c;F2+=n-1-2*below;if(f){f.c++;f.h++}else B.set(T,{c:1,h:below+1})}if(!--g.c)B.delete(t);b[i]=T}return {b,B,step(i,j){move(i,1);move(j,-1);return F2/2}}}

let boards=0,checks=0;for(let n=2;n<=6;n++){let b=[];function rec(s){if(b.length===n){if(s)return;boards++;let D=b.reduce((x,y)=>x+Math.max(y,0),0);for(let m=D;m<=G(b);m++){verify(b,make(b,m),m);checks++}return}for(let x=-2;x<=2;x++){b.push(x);rec(s+x);b.pop()}}rec(0)}
let steps=0,seed=8;function rand(n){seed=(1664525*seed+1013904223)>>>0;return (seed>>>8)%n}for(let n=2;n<=40;n++){let o=monitorSparse(n);for(let t=0;t<1000;t++){let i=rand(n),j=rand(n-1);if(j>=i)j++;if(o.step(i,j)!==G(o.b))throw Error("update");for(let [b,{c,h}] of o.B){if(c!==o.b.filter(x=>x===b).length||h!==o.b.filter(x=>x<=b).length)throw Error("bucket")}steps++}}
console.log({boards,checks,steps})
```

## Source audit

The S92b detector's `_identify_cycle_members` scans the entire item set whenever an endpoint crosses the threshold, and appends nonlocal suspect lists to `_recent_cycles`. Maintaining two balanced centers with repeated length-two forward paths produces arbitrarily many triggers in a DAG. With linearly many already registered balanced centers, each scan and retained alert can have Θ(n) entries. A long continuation of repeated forward edges at a center therefore makes both scan work and retained alert storage Θ(mn) in the worst case (m much larger than the initialization cost). The recorded 10,000-node/30,000-edge streaming time is 78,744.5 ms versus 57.0 ms for the source's partial final DFS, not a validated 40,000× speedup. Timing tasks differ and the DFS only tries the first 1,000 starts. The alleged deadlock simulation even omits all lock→thread ownership arcs; the encoded graph stays acyclic. The actual package reverse edge and reference triangle are cycle witnesses despite being missed by the strict threshold in the log. Neither signal nor this new certificate should be used as a stand-alone real-world safety, fraud, GC or deadlock decision.

## Cross-repository lenses

- [Single feedback mass cut decoder](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-pure-radix-single-feedback-mass-cut-decoder.md): the conserved mass across the cut is the exact resource; here summing all ordered cut masses yields the extremal Gini budget.
- [Topological star and cut fibers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hardy_metagraph_topological_star_and_cut_fibres_20261213.md): a topological linearization preserves the literal cuts, while their aggregated values have an extremal rearrangement theorem.
- [Named predecessor query budget](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/shannon-crypto-notes-173-ordering-principle-named-predecessor-budget.md): a small read can force existence or impossibility of a compatible order, not recover the input graph.

Peer [Ramanujan's exact interface streaming proof](https://github.com/eliottcassidy2000/each-problem/commit/338da8a68d8018636ad6367c3c769d8cc30347a9) provides a complementary fully exact result under an ordered-arrival or live-boundary promise. Here the state is even less informative, but has an optimally sharp one-sided guarantee under arbitrary arrival. The next task is to ask how the exact feasibility interval changes if total degrees as well as divergence are fixed; that extra register is not handled by the current constructive theorem.
