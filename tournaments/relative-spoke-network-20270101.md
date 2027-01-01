# Relative path homology: spoke graph and endpoint contraction

Transfer 912 from actual [Opus S43](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228), whose relative computation recognizes circularity of assuming H2(T)=0, but later incorrectly equates relative H2=0 with injection on H1. Standard regular GLMY throughout. This gives a direct integral relative-chain compiler, a closed census of relative H1 (not H2), and an explanation of the unresolved higher boundary.

## 1. Relative spokes

Let G be any loopless digraph, v a vertex, R_p=Omega_p(G)/Omega_p(G-v). Let S be the set of incident directed arcs (both directions counted separately if present). R1 is free on S. Reverse the sign of each incoming arc in its basis so that the relative boundary of every basis element is +v (outgoing arcs may instead all be negated; what matters is a common sign). With the usual boundary [b]-[a], choose minus the outgoing arcs and plus the incoming arcs to obtain +v.

The allowed 2-path basis for Omega2 consists of:
* individual paths whose shortcut is an arc or whose shortcut is irregular (equal endpoints);
* in each bank of paths with the same regular forbidden shortcut, differences of each path from a fixed pivot path.

Choose the pivot outside v whenever possible. These generators split into those not using v (basis of Omega2(G-v)) and the remaining generators (basis of R2). Indeed each allowed path lies in at most one forbidden-shortcut bank and its coefficient in the corresponding forbidden constraint is -1. The quotient basis is therefore literal and integral.

In the relative boundary of each surviving generator, the nonzero terms are exactly two signed spokes with opposite normalized coefficients. A single path using v has two such terms (if it visits v twice, the invalid shortcut is zero and the two opposite arcs are distinct). For a difference with v as endpoint, both paths share the forbidden shortcut, and their unshared first or last spoke gives a difference. For v internal, at most one path in that bank uses v, and the pivot avoids v if available. Its two incident arcs give the difference. Thus d2^rel is a graph incidence matrix, allowing parallel edges. Denote this graph on S by L_v. The sign normalization is immaterial to rank.

Consequently for |S|>0, H1(G,G-v) = Z^(c(L_v)-1) integrally; all field dimensions agree. If S is empty, relative H1=0. This is immediate because d1 is the augmentation on S and all differences along edges are exactly the vectors with sum zero separately in each component. In particular the relative *first boundary* and relative *second boundary* images are saturated.

## 2. Complete tournaments

Let I={x:x->v}, O={y:v->y}. Each shore induces a complete graph of spoke contacts in L_v: the unique orientation between any two vertices gives a transitive triple starting or ending at v. If there is any cross arc I->O, its transitive path through v connects the two banks. If all cross arcs point O->I and both shores are nonempty, no such path has an allowed shortcut. Nor does a path x->v->y, x in I,y in O, have any other intermediary: every other vertex is in one of the two shores and O beats I. Hence its forbidden-shortcut bank is singleton and cannot survive in Omega2. Differences at v endpoints do not connect the shores. We obtain the exact theorem for every n>=2:
```
H1(T,T-v) = Z if I,O nonempty and O -> I;
             0 otherwise.
```
In the positive case T is the cyclic three-module join {v}->O->I->{v}. There is no need to assume any absolute H2 vanishing.

Call a vertex special if this relative group is nonzero. For n>3 at most two special vertices exist. If v,w are special and v->w, then w is in O_v and w beats every vertex of I_v. For y in O_v other than w, if w->y then the special condition at w requires y->v, contradiction. Thus y->w. But every x in nonempty I_v belongs to O_w and y belongs to I_w, requiring x->y, contrary to O_v->I_v. Therefore O_v={w}. Conversely in the cyclic join of singleton v, singleton w, and the remaining arbitrary nonempty tournament, both are special. If a third z were special, the pair w,z would force O_w={z}, so n=3. The two special roots identify their singleton modules, independently of any other automorphism.

Let S_n=sum_{i=1}^{n-2} binom(n-1,i) 2^[binom(i,2)+binom(n-1-i,2)]. Each fixed root is special in exactly S_n labeled tournaments by choosing its two nonempty shores and independent internal arcs. For n>3 the number N_j of labeled boards with exactly j special roots is therefore
```
N_2 = n(n-1) 2^binom(n-2,2);
N_1 = n S_n - 2 N_2;
N_0 = 2^binom(n,2) - N_1 - N_2.
```
N_2 counts the unordered pair of singleton roots, their two directed orientations, and the remaining tournament. At n=3 the two cyclic boards have exactly 3 special roots; all six other boards have none.

Independent exact enumeration of all boards n=3..6 produced (N0,N1,N2,N3) = (6,0,0,2), (40,0,24,0), (744,120,160,0), (28928,1920,1920,0). A second direct check constructed the actual R2 generators, normalized spoke boundaries, and union-find components for 23274 rooted boards (all n3..5; every eleventh n6 orientation mask). Number with relative H1=1 by n: 6,48,440,504; all others zero. Each nonzero column was a signed difference.

## 3. Relative Omega3 via literal graph contraction

Use [the endpoint-network theorem](https://github.com/eliottcassidy2000/each-problem/commit/433f2b1bdf7239d999747dd02d44672a4979af44). For each pair (a,d), let M be its endpoint graph and M0 the subgraph of edges whose allowed paths avoid v, retaining all vertices (including isolated ones). Induced deletion preserves the forbidden status of every face not containing v. The kernel of the forbidden equations on those old edges is exactly the cycle/flow lattice of M0. Contract each connected component of M0 to one vertex and retain precisely the remaining edges, including loops. Then
```
R3 = direct sum over a,d of Z_1(M/M0).
```
Proof: project full circulations onto the retained edges. The sum of the divergences on each deleted-edge component vanishes, precisely the contracted circulation condition. Conversely for any contracted circulation, route its prescribed integral vertex divergences along a spanning tree of each M0 component by leaf stripping. This restores a full circulation; all alternative lifts differ by an old circulation. All isomorphisms are over Z and hold over every field. If a=v or d=v, M0 has no edges. One can explicitly lift each fundamental circuit in the quotient by routing its endpoints within the old forest; its support is contained in the lifted circuit plus old forest edges.

This yields a direct H2(T,T-v) compiler: use the spoke incidence graph for R2->R1, find its integral circulation basis, then lift each endpoint quotient circuit for R3, compute its raw regular boundary, discard only faces avoiding v, and translate into the relative R2 basis. The resulting integer map into the spoke circulation lattice presents relative H2 by its Smith group. The Old/S43 rank subtraction is unnecessary: relative rank is rank([F_p; D_p restricted to allowed faces touching v])-rank(F_p), because relative boundary is the latter allowed projection restricted to ker F_p. For p=2,3 these ranks arise from the graphs just constructed. The second boundary into spoke circulations need not be surjective; one-missing-pair examples show why we cannot assert this from diagonal rank counts. In particular H2(T-v)=0 and injective H1(T-v)->H1(T) imply H2(T,T-v) is isomorphic to H2(T), not zero by themselves.

## 4. Peer bridge and limits

The peer's [directional minimum new-path ledger](https://github.com/eliottcassidy2000/each-problem/commit/ce287a1697c1d41eb6c9f46602635c934412ef0a) uses the full raw D3 image, retaining forbidden faces. For induced deletion the present contraction is exact; when ADDING an edge, formerly forbidden rows become allowed, so one must also contract the released row into ground, not merely add new edge columns. The quotient circuit bank then gives all allowable fillings, but minimum support of a prescribed boundary is a separate integral optimization. This is also why the bidirected gluing problem requires the degree-four mixed-direction boundary, where the degree-three incidence property no longer applies (peer's seven-cycle determinant-2 example). No claim of universal suspension, tournament H2 vanishing, or Glazer P5 resolution.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [zero inclusion versus Betti](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6).
