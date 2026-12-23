# Erdős #151: exclude the full Ramsey gap +3, including K4s, by opening one nonmaximal clause

2026-12-23. This is a new necessary condition for an actual minimum counterexample, merging [our exact Ramsey-gap link budget](https://github.com/eliottcassidy2000/each-problem/commit/d921308cfbdba234ca3aa4b632b9d804ac5bd962) with [Shannon's three-page degree-nine local Wagner completion](https://github.com/eliottcassidy2000/math/commit/f18ee514e498bcad1aa03b8f7f986f9c7b9b25a5) and [Weil's closed cubic Hall escape](https://github.com/eliottcassidy2000/math/commit/ba32960b2f341a04ff5021881bfe7f44608ce703). Reviewed the actual Hall and locally-Wagner proof, including the zero-overflow finite completion to Paley17 and Fano21. Our extension removes K4-freeness in the new gap bound. It also gives a connected-link, not total-degree, obstruction.

## 1. General selector repair for saturated three-page cores containing large cliques

Let G be any finite simple graph, with each edge in at most three triangles. Use the triangle-incidence hypergraph with variable names the actual graph edges, clauses all actual triangles, and consider its connected components (isolated bare edges separate). Each clause has size3 and variables have occurrence at most3. Hall holds by counting occurrences. A nonempty family S of clauses can have |N(S)|=|S| only if every involved variable has exactly three occurrences entirely in S; hence S is a union of closed cubic components. In an incidence-connected noncubic component, every nonempty S has strict Hall.

**Strict Hall coloring lemma.** Match every clause to a distinct representative variable. Direct two arcs from its representative to the other two names. Every variable can reach an unmatched name: if a nonempty collection of matched names cannot, it is closed under both outgoing arcs, so the corresponding clauses have neighborhood of size at most their cardinality, contrary to strict Hall. Choose a shortest route to a free name for each matched variable; color free names arbitrarily and color each other opposite its chosen successor, in increasing distance order. Every clause is NAE (not all equal).

Now suppose a closed cubic component contains a triangle t that lies in a K4. **Delete only that one clause, not its edges.** Every nonempty remaining subset is proper in the original connected cubic component and has strict Hall by the equality characterization. Color the retained triangles via the lemma; if the deleted triangle is all red, complement the entire original component. The retained triangles remain NAE and the deleted triangle is now never all red. It may be all blue, which is harmless: it is not a maximal clique. All other triangles of every K4 or larger clique containing t are retained (the triangles of a clique are joined by shared edges and thus all in one original incidence component). Every maximal clique of size≥3 therefore contains a red edge. In components not containing K4, no clause may be dropped this way.

This one-clause repair establishes the red triangle-free selector in EVERY noncubic component and EVERY closed cubic component containing a nonmaximal triangle, without needing an all-triangle bichromatic coloring. Distinct incidence components share no edge variable. All bare edges can be included red. The final red graph is triangle-free and meets every ambient nontrivial maximal clique; its independent set is G-safe, proving beta(G)≥H(n) whenever the other components can be colored.

## 2. Exact link-component splitting

Take any closed cubic component without K4. Its graph Q has actual edges of that component and all of its triangle clauses: every triangle using its edge belongs to the component, by three-page saturation. At each physical vertex v its spoke link L_v is cubic and triangle-free, since each edge is in exactly three actual triangles. Split v into one copy per connected component of L_v. For each original edge uv attach its ends to the copies indexed by the component containing the opposite endpoint. This operation produces a simple K4-free graph Q* and preserves EVERY edge variable and triangle clause bijectively. Indeed the two neighbors in a triangle are adjacent in each vertex's link and so select the same copy; conversely any new triangle projects to an old triangle on distinct originals and is uniquely lifted. No extra triangle or identification is created, even when all vertices split simultaneously.

Therefore if every connected link component has at most nine vertices, Q* has max degree at most nine and page degree3. Shannon's theorem supplies a two-edge-coloring of Q*, which pulls back to an exact NAE coloring of Q. Furthermore if any link component is bipartite, Weil's functional circuit lemma supplies a coloring even without the upper size bound. (The 3-regular incidence matching yields a balanced strongly connected directed graph on edge variables; within the link the representative arc is a functional directed graph, and a bipartite component forces an even directed cycle, enabling inverse-distance alternating colors.)

**New combined criterion:** every three-page graph whose K4-free closed cubic incidence components either have a bipartite connected link component or have all connected link components of order≤9 admits a selector. This includes ALL graphs (not necessarily K4-free) with triangle-support maximum degree≤9. A large total link assembled from several small components does not obstruct it. Only a physically connected nonbipartite cubic link of order≥10 can escape the criterion.

## 3. The genuine Ramsey-gap consequence

Suppose G is a minimum-order counterexample with beta(G)=b, n=R(3,b+1), N(j)=R(3,j+1)−1 and Δ=N(b)−N(b−1). Previous result gives, with C_v the nonisolated part of G[N(v)] and s_v=d(v)−Δ,
    beta(G[C_v]) ≤ s_v,   |C_v| ≤ N(s_v),   d(v)≤b.
In ANY graph a vertex's open neighborhood is safe (every clique there extends by its center). In particular for adjacent u,v the page count of uv is the degree of u in G[C_v], bounded by s_v, and symmetrically by s_u. If all s_v≤3, every edge has at most three pages and every triangle-support degree is at most N(3)=8. Apply sections1–2 to get the sufficient selector, contradiction. Thus:

    max_v d(v) ≥ Δ+4, and necessarily b−Δ≥4.

This is unrestricted in clique number, unlike simply applying the known K4-free degree-eight result. The previous Δ+3 threshold was for the actual minimum counterexample; the new bound strictly advances it.

More structurally, EVERY minimum counterexample must have either
(A) an edge in ≥4 triangles, with BOTH endpoints of degree≥Δ+4; or
(B) an actual closed three-page K4-free triangle-incidence component, every connected spoke link component nonbipartite, with one connected spoke link component of order≥10.
In (B) all component vertices have at least eight actual triangle neighbors (cubic triangle-free nonbipartite graph has even order, and on at most6 vertices only K3,3 is possible), hence degree≥Δ+3 by N(2)=5. The vertex with a connected 10-site link has degree≥Δ+4 by N(3)=8. This case split does not assert these structures suffice for a counterexample. It precisely isolates where existing selector proofs stop under the actual Ramsey tariff.

## 4. Separate local one-vertex diagnostic (not needed in sections1–3)

For a K4-free graph and arbitrary coloring of G−v, the extension problem at v has clauses on L_v: an old link edge of color c forbids its two new spokes BOTH of opposite color. Bipartite links always extend. Every triangle-free link on at most7 sites also extends, as a small explicit finite certificate: a nonbipartite such graph either has a 5-cycle or is a chordless 7-cycle (which may be enlarged by a distance-three chord to a triangle-free graph with a 5-cycle). With a fixed 5-cycle there are at most two extra vertices; each has one of eleven independent subsets as neighbors on the cycle. They may be joined iff these attachment sets are disjoint. Exhaustive colorings up to total complement gave 16,496,32688 tests at orders 5,6,7 respectively, all extendible.

For a triangle-free link of order8 with independence≤3, extend it maximally triangle-free. Every vertex degree is at most3, at least2 (R(3,3)=6). A degree-2 vertex would leave a C5 of five nonneighbors with independence≤2; both its neighbors can cover only four of those five, contrary to maximality on a nonedge to the uncovered vertex. Thus the maximal graph is cubic. It has a C5 (nonbipartite, since independence≤3; a shortest odd cycle of length7 could have one extra vertex and cannot be cubic). The remaining three form a P3 because exactly five edges leave the cycle; the middle of the P3 attaches to one cycle vertex and its ends to two independent pairs partitioning the four remaining vertices; up to symmetry the only partition is {1,3},{2,4}. Hence this is precisely Wagner's M8, which is cubic triangle-free with alpha3.

Exact local extension on M8: removing any cycle edge makes every coloring extendible; retaining all 8 cycle edges with k of the four opposite chords gives exactly 0,0,6,24,78 failing colorings for k=0,1,2,3,4 (complete labeled arc-color assignments, including complements, for each fixed chord subset). Thus the one-vertex strategy alone hits a genuine local obstruction even though the globally saturated Wagner hosts are colorable by Shannon. This is another view of why our clause-opening and full incidence gluing must not be replaced by universal local extension.

Replay of the small link calculation (JavaScript):
```js
function bad(n,E){
 let A=[];
 for(let x=0;x<1<<n;x++){
  let m=0,v=0;
  E.forEach(([i,j],k)=>{if((x>>i&1)===(x>>j&1)){
   m|=1<<k;if(x>>i&1)v|=1<<k}});
  A.push([m,v])
 }
 let b=0;
 for(let c=0;c<1<<E.length;c++)
  if(!A.some(([m,v])=>(m&c)===v))b++;
 return b
}
let C=Array.from({length:5},(_,i)=>[i,(i+1)%5]),
 sub=Array.from({length:32},(_,s)=>s)
 .filter(s=>!C.some(([i,j])=>(s>>i&1)&&(s>>j&1)));
for(let n=5;n<=7;n++)for(let a of n>=6?sub:[0])
 for(let b of n>=7?sub:[0])for(let e=0;e<=(n===7&&!(a&b)?1:0);e++){
 let E=C.slice();
 for(let j=0;j<5;j++){if(a>>j&1)E.push([5,j]);if(b>>j&1)E.push([6,j])}
 if(e)E.push([5,6]);if(bad(n,E))throw Error("small link")
}
let R=Array.from({length:8},(_,i)=>[i,(i+1)%8]),
 D=Array.from({length:4},(_,i)=>[i,i+4]);
if(bad(8,[...R.slice(1),...D]))throw Error("cut rim");
for(let s=0;s<16;s++){
 let T=D.filter((_,i)=>s>>i&1);
 if(bad(8,[...R,...T])!==[0,0,6,24,78][T.length])throw Error("chord count")
}
```

## 5. Cross-session dictionary

[THM-3117 projected forest-boundary signed lift](https://github.com/eliottcassidy2000/math/blob/8183376ccda5f19e013f545d4d332246adcdca5f/01-canon/theorems/THM-3117-projected-five-forest-boundary-surjectivity-and-signed-holotopy-lift.md): lifting signed boundary constraints, here one unconstrained face opens the cubic sink. [Metagraph contraction ports](https://github.com/eliottcassidy2000/math/blob/8183376ccda5f19e013f545d4d332246adcdca5f/research/metagraph_spanning_path_fibers_and_contraction_ports_20261213.md): preserve the literal port incidence; here split a vertex while preserving every edge and triangle name exactly. [Trijections/reset certificates](https://github.com/eliottcassidy2000/math/blob/8183376ccda5f19e013f545d4d332246adcdca5f/05-knowledge/results/metagraph_trijections_reset_session17_20261020.md): a connected rather than aggregate local seam is the remaining obstruction. Shannon's Paley/Fano classification is the input to our new unrestricted Ramsey-gap theorem, not claimed as newly found.

The unrestricted conjecture remains open. Next focus on the connected 10-site links (Petersen and other cubic triangle-free types) or the truly four-page edge, using this stricter degree budget.
