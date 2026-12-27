# PTBW-motivated tournament variance: the sharp independent triangle bank and pinned capacity

Transfer 900/5413, index 636, [Kind-Pasteur March 20 S1](https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d). The source proposes a variance sieve for cycle observations and a Paley/class-number analogy. This note develops an exact tournament-side result, without asserting a new Chebotarev or class-group statement.

In the uniform labeled tournament on n sites, let I_T indicate a cyclic triple T, so P(I_T=1)=1/4. Write m=binom(n,2). We use [Hadamard's signed incidence forest theorem](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-cyclic-triangle-incidence-forest-fourth-cumulant-polyhedral-seam.md): the triangle indicators in a named family F are jointly independent exactly when its bipartite incidence graph J (triangle sites and their distinct physical edge sites) is a forest. The new result is its exact maximum size on K_n and the optimal pre-pinned variant.

## Sharp unconditional bank

For every n≥3, the largest family of mutually independent cyclic-triangle indicators has

**B(n)=floor((m−1)/2).**

Proof of upper bound: if t>0 triangles form an incidence forest with e used physical edges and c connected components, J has 3t incidence edges and t+e nodes. Hence e=2t+c≥2t+1 and e≤m.

Construction: maintain a single incidence tree, each new triple meeting the used physical edge set in exactly one edge and thereby adjoining exactly two new edges. At n=3 start with 012; at n=4 add 013, leaving edge 23 uncovered. Induct n→n+2 with added sites u,v. The invariant is all edges covered if m odd, all except one if m even.

- If no old edge is missing, choose distinct old i,j. Add {i,j,u}, then {i,u,v}, then {k,u,v} for every old k distinct from i,j. Each adds exactly two edges, leaving only {j,v} missing.
- If old edge {i,j} is missing, choose old k different from i,j. Add {j,k,u}, then {k,u,v}, then {l,u,v} for every old l distinct from j,k. This leaves just the old {i,j} and new {j,v} missing. Add {i,j,v}, meeting the old used set in {i,v} and adding both missing edges.

Since binom(n+2,2)−binom(n,2)=2n+1 is odd, the invariant toggles correctly. This proves the exact capacity in all four parity classes of n, and even constructs a tree bank using all edges whenever m is odd. The all-zero probability of this bank is exactly (3/4)^B(n), not just a variance estimate. There is no claim that testing this bank alone certifies transitivity.

## Pinned edges: preserve the original Bernoulli(1/4) marginals

Fix a set P of physical edges whose orientations have been supplied. Require the queried family to remain mutually independent with the same Bernoulli(1/4) marginals under **every** assignment of those pin values. Each triangle must contain at most one pinned edge.

For such a family, the necessary and sufficient criterion is:

**J is a forest and each connected component of J contains at most one pinned edge node.**

Indeed, write the cyclicity constraint at every triangle as its three edges being a fixed signed version of a single triangle-direction bit. Let e,t,c,beta=e_J-v_J+c=2t−e+c be the ordinary graph parameters. Let p_used be the number of pinned edge nodes in J, and c_pin the number of components meeting pins. The all-cyclic conditional probability is zero if the signed equalities plus pins are inconsistent; otherwise it is exactly 2^(c−c_pin−e+p_used). Compare with the independent target 4^(−t): their ratio is 2^(beta+p_used−c_pin). Both exponent summands are nonnegative. It can equal 1 only if beta=0 and p_used=c_pin; in that case assignments are always consistent (one pinned direction per tree), and the same holds for every subfamily. Inclusion-exclusion gives full conditional independence. If a triangle contains two or three pins, its probability can be 0,1/2,1 rather than 1/4; it is excluded by the marginal requirement.

For a given cardinality p=|P|, allowing the pin set to be chosen optimally, the sharp conditional bank size is

**B(n,p)=floor((m−max(1,p))/2)** for 0≤p≤m.

The case p=0 is the first theorem. For p>0, every component uses two new free-edge degrees per triangle, so 2t≤e−p_used≤m−p. For attainment choose any t=B(n,p) triangles from the constructed unpinned bank. They form a forest with e=2t+c; the unused edges and one eligible pin in each used component supply exactly m−e+c=m−2t≥p possible pins. Choose p of these, retaining conditional independence. This also handles t=0 by choosing arbitrary pins. This is an optimum over pin locations, not a guarantee for every prescribed pin set.

For a fixed pin set there is a genuine geometric loss, e.g. if pins are the entire star of a site, no triple through that site is eligible (it contains two pins). All eligible triangles lie in K_(n−1), and hence the exact capacity for n≥4 is floor((binom(n−1,2)−1)/2). In the even free-edge case this is one smaller than the optimally located pins. For n=3 the star capacity is zero.

A useful algorithmic translation for arbitrary available triangle menus: replace each triangle by a pair of ordinary links on its three physical-edge nodes, for example connect its first edge to each of the other two. Taking both links for every selected triangle preserves the incidence cycle rank (contract one incidence edge at each triangle node). The independent-family criterion is therefore exactly graphic matroid parity on disjoint link-pairs. Under pins, identify every pinned edge node with one common root, retaining unused pins, so that a tree component with two pins creates a cycle. Omit triangles with two or more pins. This realizes the conditional family criterion as the corresponding graph-parity problem, rather than a fictitious independent edge set on physical vertices. No particular weighted matroid-parity algorithm or new running time is claimed.

## Exact replay

Enumerate all tournaments at n=3..6, accumulate their full cyclic-triangle indicator mask distributions, and apply the Boolean superset zeta transform to get each all-cyclic intersection count. Compare with forest test for every family. Results:
- n=3: 2 families, 2 independent, maximum 1.
- n=4: 16 families, 11 independent, maximum 2.
- n=5: 1024 families, 226 independent, maximum 4.
- n=6: 1,048,576 families, 20,011 independent, maximum 7.

The all-cyclic test is equivalent here to joint independence by the signed-incidence law. Also replayed the explicit connected construction for all n=3..80, and ran 118,704 eligible-family/pin-set comparisons at n=3..5 to verify the optimum by pin cardinality. These counts test the structure and intersection law, not merely the upper bound.

```js

function site(n){let edges=[],T=[];function E(i,j){return edges.findIndex(([a,b])=>a===i&&b===j)}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([E(i,j),E(j,k),E(i,k)]);return {edges,T}}
function forest(m,T,s,pin=0){let par=[...Array(m).keys()],used=0;function f(a){while(a!==par[a])a=par[a];return a}for(let i=0,x=s;x;x>>>=1,i++)if(x&1){let [a,b,c]=T[i];used|=1<<a|1<<b|1<<c;let u=f(a),v=f(b),w=f(c);if(u===v||v===w||w===u)return false;par[v]=u;par[w]=u}let roots=new Set;for(let i=0;i<m;i++)if((pin&used)>>i&1){let r=f(i);if(roots.has(r))return false;roots.add(r)}return true}
function verify(n){let {edges,T}=site(n),m=edges.length,t=T.length,L=2**t,counts=new Int32Array(L),pow4=Array.from({length:t+1},(_,i)=>4**i);for(let x=0;x<2**m;x++){let s=0;T.forEach(([a,b,c],i)=>{let u=x>>a&1,v=x>>b&1,w=x>>c&1;if(u===v&&v!==w)s|=1<<i});counts[s]++}for(let i=0;i<t;i++)for(let s=0;s<L;s++)if(!(s>>i&1))counts[s]+=counts[s|1<<i];let max=0,banks=0;for(let s=0;s<L;s++){let k=0;for(let x=s;x;x&=x-1)k++;let y=counts[s]*pow4[k]===2**m;let f=forest(m,T,s);if(y!==f)throw Error("independence");if(f){max=Math.max(max,k);banks++}}return {n,max,banks,families:L}}
function build(n){let F=[[0,1,2]];if(n%2===0)F.push([0,1,3]);let init=n%2===0?4:3;for(let s=init;s<n;s+=2){let U=new Set(F.flatMap(([a,b,c])=>[[a,b],[a,c],[b,c]].map(x=>x.sort((a,b)=>a-b).join(","))));let miss=[];for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)if(!U.has(i+","+j))miss.push([i,j]);if(miss.length>1)throw Error("missing");let j=miss.length?miss[0][1]:1,k=miss.length?[...Array(s).keys()].find(x=>!miss[0].includes(x)):0;F.push([j,k,s],[k,s,s+1]);for(let i=0;i<s;i++)if(i!==j&&i!==k)F.push([i,s,s+1]);if(miss.length)F.push([...miss[0],s+1])}let used=new Set;for(let i=0;i<F.length;i++){let [a,b,c]=F[i].sort((x,y)=>x-y),es=[a+","+b,a+","+c,b+","+c],old=es.filter(e=>used.has(e)).length;if(old!==(i?1:0))throw Error("attachment");es.forEach(e=>used.add(e))}if(F.length!==Math.floor((n*(n-1)/2-1)/2))throw Error("max");return F.length}
let rows=[3,4,5,6].map(verify),constructions=0;for(let n=3;n<=80;n++){build(n);constructions++}let pinChecks=0,maxByPin=[];for(let n=3;n<=5;n++){let {edges,T}=site(n),m=edges.length,t=T.length,A=Array(m+1).fill(0);for(let p=0;p<2**m;p++){let j=0;for(let x=p;x;x&=x-1)j++;for(let f=0;f<2**t;f++){if(T.some((row,i)=>(f>>i&1)&&row.filter(e=>p>>e&1).length>1))continue;if(forest(m,T,f,p)){let k=0;for(let x=f;x;x&=x-1)k++;A[j]=Math.max(A[j],k)}pinChecks++}}for(let j=0;j<=m;j++)if(A[j]!==Math.floor((m-Math.max(1,j))/2))throw Error("pin max");maxByPin.push([n,A])}
({rows,constructions,pinChecks,maxByPin})
```

## Relation to the source and audit

Any two distinct triple indicators are independent, even when they share one physical edge: condition on that edge and each has conditional probability 1/4, using disjoint remaining bits. Thus Var(sum I_T)=3 binom(n,3)/16 **exactly**, not an approximation with a lower true variance as claimed by the source. Chebyshev applies to that exact variance; a large independent bank gives a separate exponential bound for the all-zero bank. The regular-triangle density is (n+1)/(4(n−2)), with 1/3 only at n=11. It is fixed by regularity, not a density theorem in p.

The source's p=3 special unit factor is also missing in the L-value implementation: the analytic class number formula is L(1,χ)=2πh/(w√p), w=6 at -3 and w=2 for the other prime discriminants considered, so L(1,χ_-3)=π/(3√3), not π/√3. The purported logarithmic-sine sum for an odd character is zero by pairing a with p−a, so it cannot supply this L-value. The actual Paley23 path count is recorded in the later [circulant census](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/experiments/tournament_pseudoprimes_20261021/paley23.out): H=15760206976379349, which is divisible by h(-23)=3, whereas the S1 output had no value yet. This is an archived finite observation. No general class-number divisibility or L-function estimate follows. The [prior class-number ranking excess theorem](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-4666-class-numbers-are-ranking-excesses-of-kronecker-tournaments-and-local-optimality-of-the-natural-paley-order-excludes-a-real-zero.md) gives a distinct exact arithmetic observation, not Hamilton path divisibility.

Three archive lenses:
- [Signed mixed triangle holonomy](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-crypto174-mixed-triangle-fourier-holonomy.md): conditioning can retain or frustrate a full seam, rather than just lower an independent count.
- [Triangle-boundary homology matroid](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/heraclitus-erdos151-triangle-boundary-homology-matroid-and-shortened-code.md): choose paired witnesses under actual rank constraints. The parity reduction here has a graphic edge-node carrier, not that clique receiver matroid.
- [Triangle parity spectral read packing](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/kaczynski-tournament-triangle-parity-spectral-cut-read-packing.md): the geometry of pinned arcs changes what the observer can recover, here even at the conditional independence level.

This is a variance-separation and extremal observation-bank theorem in independent-edge random tournaments. It does not prove anything about actual prime adjacency, class group torsion, a Chebotarev improvement, or the original real-root question. Next question: partition all named triples into the fewest such independent banks, retaining attachment geometry rather than implementing independent copies.
