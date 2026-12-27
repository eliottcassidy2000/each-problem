# Transfer 950 — Every graph embeds in an odd-cycle conflict graph; the Petersen triangle carrier needs exactly 15 sites

Source [Kind-Pasteur March 21 S18, six patterns](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a). Its original duality-reversal analogy conflates the Kneser root-support graph with the OCF odd-cycle conflict graph. The archive already corrected this carrier identification in [THM-261](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/01-canon/theorems/THM-261-petersen-root-orthogonality.md) and MISTAKE-507. We now give a constructive answer on the **induced conflict-subgraph** question, including a sharp minimal regular carrier for all triangle-free subcubic graphs. This is about selected cycles inside Ω(T), not whether the *entire* Ω(T) is equal to a given graph.

## 1. Arbitrary finite graph as selected odd-cycle intersections

Let G be a nonempty finite simple undirected graph, with v vertices, e edges, maximum degree Δ. Choose an odd integer ℓ≥max(3,Δ). Make one physical site x_ab for each edge ab∈G, shared by exactly the supports assigned to a and b. For each vertex a create ℓ−deg(a) private sites. Thus its named support S_a has exactly ℓ sites; two distinct supports intersect exactly in the one corresponding edge site if adjacent in G and otherwise are disjoint.

On each S_a choose a cyclic ordering and prescribe its directed ℓ-cycle. Since two supports share at most one site, no ordered pair of sites is prescribed twice. Therefore extend all prescribed directions arbitrarily to a tournament. Its Ω(T) contains G as the induced graph on those selected cycles. The host order is ℓv−e.

In fact the extension can always be made regular and hence strong, at the least odd integer at least ℓv−e. The prescribed arcs form a balanced partial digraph: each selected directed cycle adds one in- and one out-arc to each of its sites, with no duplicate arc. On an odd-order complete graph the remaining undirected graph has even degree at every site. Orient each of its Euler circuits cyclically, completing a balanced tournament. A regular tournament is strongly connected: a nontrivial directed cut with all arcs from A to B would give a strictly positive net outward score balance on A. This proof requires no special group symmetry in G.

If G is triangle-free, every host site is in at most two selected supports (three would form a triangle of conflicts). Different neighbors of a selected cycle then require different shared sites, so any common cycle length ℓ must satisfy ℓ≥Δ. Hence the least odd length at least max(3,Δ) is the optimal common odd-cycle length for triangle-free G. In particular, such G has a selected directed-*triangle* realization **if and only if** Δ≤3.

## 2. Sharp smallest triangle and regular triangle carriers

Assume G is triangle-free and Δ≤3. Let D be the induced subgraph of G on vertices of degree≤2, and let ν(D) be its matching number. Then the optimal host order for an induced realization by distinct directed triangles is exactly
```
N_min = 3v−e−ν(D).
```
The optimal **regular** host order is precisely the least odd integer ≥N_min.

Lower bound: if t_a denotes the selected triangle at vertex a, every physical site lies in at most two of these triangles. Along each graph edge ab the intersection has size either one or two, never three, since a fixed triple in a tournament contains at most one directed triangle up to cyclic rotations. Call an edge doubled when its intersection has size two. For a vertex a the sum of the sizes of its intersections with its distinct neighbors is≤3, as none share a site (a triangle of G would otherwise result). Consequently doubled edges form a matching and have both endpoints of degree≤2. Counting physical sites in the union of selected triangles gives 3v−e−#doubled edges≥N_min, irrespective of any unused sites. The lower bound for regularity also includes odd host order.

Upper bound: choose a maximum matching in D. Give every graph edge one shared site, plus a second site precisely on matched edges; pad all triangles with private sites to size three. The resource constraint follows from deg(a)+1≤3 on matched endpoints. Doubled pairs share exactly their two named sites u,w; orient the common arc u→w and orient each of the two triangles u→w→a_i→u for its respective third site. Since the doubled edges are a matching, each triangle participates in at most one such joint constraint. The other triangles can be oriented independently, and all remaining arcs filled. This attains N_min.

Regular extension requires one further subtlety: simply orienting the remaining edges along Euler circuits after doubled intersections may fail, because u→w was counted in two prescribed triangles but is really only one arc. Precisely at u and w the balance has defects −1 and +1 respectively in out-minus-in score. All doubled endpoint sites are disjoint. At each doubled pair choose a helper site z that is not any doubled endpoint and is outside the union {u,w,a_1,a_2}; prescribe the two previously unset arcs u→z→w. Such z exists after padding to the least odd N≥N_min: outside the doubled endpoints there are at least two third sites if any doubled pair exists, and their total count is odd, hence≥3. Their two excluded third sites cannot exhaust the set. The correction arcs for different doubled pairs cannot conflict: each has a unique doubled endpoint and a helper outside all doubled endpoints. These short paths restore balanced prescribed directions, after which the same Euler-circuit completion works. With no doubled edges the partial digraph was balanced already. That proves the sharp regular bound, not just a crude large extension.

Examples:
```
C5: v=5,e=5,ν=2, N_min=8, N_regular=9
K3,3: v=6,e=9,ν=0, N_min=N_regular=9
Petersen: v=10,e=15,ν=0, N_min=N_regular=15.
```
For a triangle-free cubic graph the supports have no private sites and each graph edge uses exactly one common site, making the raw undirected union of prescribed triangle edges the line graph L(G) on edge sites. This dual pair construction is very different from identifying G with an arc Kneser graph. In particular every simple cubic Moore graph *if it exists* admits a regular tournament triangle realization of its conflict graph by this rule, with order controlled by its number of edges; no proof of existence of a further Moore graph follows.

## 3. Literal Petersen regular tournament

Use the usual outer five-cycle, five spokes, inner pentagram. Number the fifteen graph edges lexicographically by endpoint labels 0,...,9 (outer 0..4, inner 5..9). The ten selected triangle supports are
```
[0,1,2], [0,3,4], [3,5,6], [5,7,8], [1,7,9],
[2,10,11], [4,12,13], [6,10,14], [8,11,12], [9,13,14].
```
Here is one fully oriented regular tournament in outgoing-row bitmask notation:
```
9898,18892,13617,21172,7491,21202,11405,12052,
19561,12630,23082,12845,25027,17722,2773.
```
Each row has seven ones; each selected triple is cyclic; the 45 pairs of selected triangles have intersection adjacency exactly the desired Petersen graph. This uses the provably minimal fifteen sites even without requiring regularity. The source's claim of Petersen exclusion as a general **substructure** of tournament conflict geometry is therefore false in this literal marked sense. It says nothing about the full graph Ω(T) having only these ten vertices. The full graph has many other directed odd cycles.

Exact replay: exhaust every labeled simple graph at v=1,...,6; discard triangles and degree>3. The surviving counts are 1,2,7,41,383,5318, 5752 graphs total. For each compute ν(D) by branching over its edges, form the shared/private sites above, orient the triangles; verify both arbitrary and minimal regular completions (11,504 controls). Check each triple and all pairs against G, and regular degrees exactly. Also the ten-vertex Petersen witness passes. A succinct algorithm for the final Euler step is: while an unused incident undirected edge exists, traverse it, remove it and orient it in the traversal direction. Every maximal unused trail starting at a vertex of an even-degree component returns to that vertex; repeat until no edges remain.

## 4. What the pair-indexed root analogy really predicts

For positive roots e_i−e_j of A_(n−1), orthogonality is exactly disjointness of pair supports, as proved in repaired THM-261. The skew basis E_ij−E_ji shares the pair indexing; it is a sum of opposite root-space vectors, not itself a positive root vector of sl(n). Its commutator for a shared endpoint is a signed skew basis vector, whereas disjoint supports commute. This gives the exact local pair-root carrier. The cycle-incidence lifting above shows why it cannot constrain all induced odd-cycle conflict graphs to line-graph or Johnson types.

In the source's idealized scheduling model, if any two transmissions sharing an endpoint are incompatible, valid simultaneous transmission sets are matchings, equivalently independent sets of J(n,2) (cliques of K(n,2)), not independent sets of the Kneser graph. Covering every link by time slots is therefore edge-coloring K_n. The exact optimum is n−1 when n even, n when n odd: each slot uses at most floor(n/2) links, giving the lower bound; for even n label vertices by infinity and Z/(n−1), and in round r pair infinity with r and the rest by (r+j,r−j). The rounds partition all edges because 2 is invertible mod n−1. For odd n add a dummy vertex to the even construction and remove its link in every round. At n=5 this gives five slots, not the Kneser chromatic number three. This is a theorem for that stated idealized half-duplex matching model, not a claim about general wireless interference or a scheduling performance measurement.

The other source analogies to learning, voting, chemistry and Fisher information need their own actual transfer maps, not an identification based on dimension alone. The exact tournament condition is a support-incidence condition, not a universal property of ecological or neural-network competitions.

Three archive lenses: [repaired A4 root orthogonality](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/01-canon/theorems/THM-261-petersen-root-orthogonality.md), [Petersen corner graph versus full cycle support](https://github.com/eliottcassidy2000/math/commit/162196874e098114ea0aa3d70aaa988e384f3584), and [two-edge-coloring and Tutte–Potts](https://github.com/eliottcassidy2000/math/commit/c136da72a8fac6804d728b320a748271d6c02eaf). The [peer named endpoint-cover method](https://github.com/eliottcassidy2000/each-problem/commit/9c74c6f8e73066f3ae9a52f10b397c355cf9df8f) likewise asks whether local relations physically compose: shared endpoint arcs here must genuinely agree, and balancing duplicated arcs requires the explicit helper path. No underlying Moore, Pollock, or optimization conjecture is asserted.
