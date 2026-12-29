# Exact raw-arc repair tariff at the prime-state Hodge collision

Corpus pass 105/127, chunk 87 (lines 33068–33420 in the frozen source). New result: an exact optimal fixed bank for the missing arithmetic coordinates, not a proof of unrestricted Chan–Pak, Collatz, or plane coloring.

## Model and answer

Let p be an odd prime and n≥3. Orient the complete graph once, and center the p-state palette a_ji=1−a_ij by b_ij=a_ij−1/2. The trusted observations are all divergences and all triangle curls (a single rooted triangle bank suffices). Additional reads are individual previously unread arc symbols in F_p, each once. All errors below affect only these additional reads; the original bank is exact. Recover the whole labeled board.

If p∤n there is no remaining ambiguity. If p|n the exact additional budgets are:

| error model | minimum |
|---|---:|
| no error | n−2 |
| one known erasure | n−1 |
| one arbitrary wrong symbol or two known erasures, n=p | n |
| one arbitrary wrong symbol or two known erasures, n≥2p | n+ceil((n−1)/(3p−1)) |

Thus the first prime-state collision has slopes 9/8, 15/14, 21/20 at p=3,5,7, respectively. For example p=3,n=9 needs 10 reads, while p=5,n=15 needs 16, p=7,n=21 needs 22. This is an exact result for arbitrary additive palette data, not a noisy estimate of scalar H.

## 1. The precise obstruction

Write B for the signed vertex-edge incidence matrix, choosing the sign so that B^T v has edge v_j−v_i. Two solutions with the same curl differ by B^T v, by integration along triangles with a fixed root. Their divergence agrees iff (nI−J)v=0 in F_p. If p∤n, only constants work. If p|n, exactly Σv_i=0 works, a space of dimension n−1 modulo the constant line, hence n−2 dimensions of residual ambiguity.

A read graph G reports the gradient on its edges. Every gradient vanishing on all these edges corresponds to a potential constant on each connected component. Suppose G has c components with sizes s_i. Then Σ s_i v_i=0. Since the all-constant potential has zero sum, the observation is injective precisely when:
* c=1; or
* c=2 and neither component size is divisible by p.

For c≥3, one linear constraint on c constants leaves at least one nonconstant solution after quotienting by constants. With c=2 and both sizes divisible by p, the two constants are unconstrained. With c=2 and nonzero s_1, s_2=−s_1 forces equality.

For distance at least d in the additional-symbol linear code it is therefore necessary and sufficient that this component test pass after deleting every set of ≤d−1 read edges (including the empty set). The test is on actual physical arcs. This proves the coding-theoretic equivalence, including two erasures versus one wrong symbol.

The clean budget n−2 follows both from dimension and the graph of an isolated vertex plus a tree on the rest; its components have sizes 1,n−1. One erasure is solved by a star (every deletion splits off one vertex). No forest with n−2 edges passes the one-erasure test: it either starts with three components or has exactly two and some edge that creates a third. Hence n−1.

## 2. Lower bound for distance 3

A passing graph is connected or has two components. In the latter case each component must be 3-edge-connected unless it is a singleton, so e≥ceil(3(n−1)/2). This is at least the claimed budget for n≥2p≥6 (and at least n for n=p≥3).

For a connected graph, it has at most one bridge: deleting two distinct bridges creates at least three components. If n=p, no tree passes and a cycle suffices, giving exactly n. Assume henceforth n≥2p. Put r=e−n.

**No leaves.** Every vertex has degree ≥2. If all have degree 2, G is a cycle, and two cuts isolate p consecutive vertices, forbidden. Otherwise suppress maximal degree-two chains, retaining their endpoints and allowing loops/multiple edges in the resulting core. If h is the number of vertices of degree ≥3, then the core has h+r edges. The degree sum gives 3h≤2(h+r), so h≤2r. Each chain has at most p−1 internal vertices: p consecutive internal vertices could be isolated by cutting two boundary edges, leaving components of sizes p,n−p. Consequently
[
n≤h+(p−1)(h+r)≤(3p−1)r.
]

**A leaf.** There can be only one, as each leaf edge is a bridge. Delete it and call the result G'. This graph is connected and bridgeless, and retains the same r=e−n. Every vertex in G' has degree ≥2; the former leaf's neighbor has degree ≥2. If G' is a cycle, there are n−2≥p consecutive ordinary sites avoiding that neighbor, again producing a forbidden p-cut. Otherwise suppress chains as before. Any contiguous segment of p ordinary internal sites not containing the marked neighbor gives a forbidden cut; likewise any segment of total weight p if that special internal site has weight 2 (it carries the leaf). Such a segment exists whenever a chain with that special site has weight ≥p: there are at least p−2 ordinary sites, and one can take exactly p−2 of them adjacent to the special site from the two sides. Chains without the special site use unit weights. In particular each chain has at most p−1 ordinary internal vertex slots, even when the special site is internal. Applying the degree calculation in G' yields
[
n−1≤(3p−1)r.
]
This bound includes the case where the leaf attaches directly to a core vertex. Thus e≥n+ceil((n−1)/(3p−1)). The +1 in the capacity is genuine, not a rounding artifact.

## 3. Sharp construction at every n≥2p

Set r=ceil((n−1)/(3p−1)). Start with a 3-edge-connected cubic core on 2r vertices: for r=1 use two vertices joined by three parallel edges; r=2 use K4; r≥3 use the r-gonal prism. The prism is 3-edge-connected: a proper cut that splits both cycles has at least four horizontal crossing edges; if just one cycle splits it has at least two horizontal and one vertical edge, and if neither splits a nontrivial cut crosses r≥3 vertical edges.

Give each of the 3r core edges 0,…,p−1 internal sites (subdivide independently). As long as n≤(3p−1)r, assign exactly n−2r internal sites. If n=(3p−1)r+1, saturate them all and add a single leaf to a core vertex. In the two-vertex multi-core case at least two paths are subdivided, which is feasible since n≥2p, to make the final graph simple. The capacity and nonnegativity follow from the definition of r. The result has exactly n sites and n+r read arcs.

No deletion of one or two arcs can disconnect the cubic core after suppression: at most two core edges are interrupted. A two-edge cut in the subdivided portion can therefore only isolate one contiguous internal chain segment of size 1,…,p−1. If the leaf is present, cutting its bridge (possibly together with one other edge) instead isolates the singleton leaf. No two-edge deletion creates three components, and no disconnected component has size divisible by p. Thus the distance-3 component test passes, completing the exact lower/upper match.

At n=p use a p-cycle: cutting two edges makes at most two nonempty components, neither p-divisible.

## 4. Exact replays

The following self-contained JavaScript verifies the component test on all labeled graphs at (p,n)=(3,3),(5,5),(3,6), and every construction at primes 3,5,7,11,13,17,19 with n=p,2p,…,8p. Observed 1,384,666 component tests, 56 constructed graphs. Distance 1/2/3 minima: [1,2,3], [3,4,5], [4,5,7]; respective multiplicities [3,3,1], [110,140,72], [990,558,1830]. The proof covers every p and n meeting the stated assumptions.

```js

function good(n,p,E,d=3) {
 let checks=0;
 function ok(x=-1,y=-1) {
  checks++;
  let par=Array.from({length:n},(_,i)=>i);
  function root(i){while(par[i]!==i)i=par[i];return i;}
  for(let j=0;j<E.length;j++) if(j!==x&&j!==y){let [a,b]=E[j];par[root(a)]=root(b)}
  let counts=new Map();for(let i=0;i<n;i++){let k=root(i);counts.set(k,(counts.get(k)||0)+1)}
  return counts.size===1 || (counts.size===2 && [...counts.values()][0]%p!==0)
 }
 if(!ok())return [false,checks];
 if(d>=2)for(let i=0;i<E.length;i++)if(!ok(i))return [false,checks];
 if(d>=3)for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(!ok(i,j))return [false,checks];
 return [true,checks];
}
function witness(n,p){
 if(n===p)return Array.from({length:n},(_,i)=>[i,(i+1)%n]);
 let r=Math.ceil((n-1)/(3*p-1)), core=[];
 if(r===1)core=[[0,1],[0,1],[0,1]];
 else if(r===2)for(let i=0;i<4;i++)for(let j=0;j<i;j++)core.push([j,i]);
 else for(let i=0;i<r;i++)core.push([i,(i+1)%r],[i+r,(i+1)%r+r],[i,i+r]);
 let leaf=n===(3*p-1)*r+1, extra=n-2*r-(leaf?1:0), cur=2*r,E=[];
 let counts=core.map(()=>0);
 if(r===1){counts[0]=counts[1]=1;extra-=2}
 for(let i=0;i<counts.length;i++){let take=Math.min(p-1-counts[i],extra);counts[i]+=take;extra-=take}
 if(extra!==0)throw Error("capacity");
 core.forEach(([a,b],i)=>{for(let j=0;j<counts[i];j++){E.push([a,cur]);a=cur++}E.push([a,b])});
 if(leaf)E.push([0,cur++]);
 if(cur!==n||new Set(E.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join(","))).size!==E.length)throw Error("bad graph");
 return E;
}
let checks=0, constructed=0, exhaustive=[];
for(let p of [3,5,7,11,13,17,19])for(let k=1;k<=8;k++){
 let n=p*k,E=witness(n,p),expected=k===1?n:n+Math.ceil((n-1)/(3*p-1)),[pass,c]=good(n,p,E);checks+=c;constructed++;
 if(!pass||E.length!==expected)throw Error("failed "+p+" "+n);
}
for(let [p,n] of [[3,3],[5,5],[3,6]]){
 let A=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)A.push([j,i]);let min=[Infinity,Infinity,Infinity],num=[0,0,0];
 for(let k=0;k<2**A.length;k++){let E=A.filter((_,i)=>(k>>i)&1);for(let d=1;d<=3;d++){let [pass,c]=good(n,p,E,d);checks+=c;if(pass){if(E.length<min[d-1]){min[d-1]=E.length;num[d-1]=0}if(E.length===min[d-1])num[d-1]++}}}
 exhaustive.push({p,n,min,num});
}
return {checks,constructed,exhaustive};

```

## 5. Structural bridges and next test

* [Prime-state metagraph edit/deletion](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/shannon_p_state_metagraph_edit_and_deletion_spectra_20261211.md): keeping the prime-state arc alphabet rather than the scalar unmarked orbit is essential here. The Hodge collision is additive over F_p, not a statement about an arbitrary p-color involution.
* [Planar five-direction Jacobian and 27](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/planar_five_direction_27_records_20261208.md): the five-direction proof is a degree-bound certificate, while the 27+32t→47+54t cylinder exchanges 2- and 3-adic addresses. Both demonstrate that an exact local projection still needs the missing coordinates to recover its source. Neither proves eventual Collatz descent.
* [Mod-19 phase-locked coloring](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hadwiger_nelson_mod19_tournament_20261208.md): its sixth/seventh color depends on an extra physical constraint, just as a residual arc budget depends on the actual read graph, not an unmarked symmetry count. The norm-seven hexagon's palette is a numerical echo, not a plane lower bound.
* [Peer Fermat switching symmetry](https://github.com/eliottcassidy2000/each-problem/commit/c4b172ba45baf10a3df93869b5e41f627d784f82) and [Ramanujan's multiple-error cut refinement](https://github.com/eliottcassidy2000/each-problem/commit/43c56cba66d2a7baa1b39de71bcf94bed6d29fce) motivate separating the sum-constrained harmonic space from the full signed matching-register kernel. The second link is Euclid's earlier binary baseline; Ramanujan extended its cut lower bound in the public discussion, not in that commit.

Next: distance ≥5 replaces the above by p-divisible cuts and 3-component cuts of size at least 5. What are the exact optimal capacitated cores? The present linear price improves towards 1 as p increases but neither resolves the full noisy original bank nor establishes a result about H realizability or any unrestricted conjecture.
