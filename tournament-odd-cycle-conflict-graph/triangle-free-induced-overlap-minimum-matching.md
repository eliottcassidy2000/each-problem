# Transfer 313 / archive S5: minimal physical realization of triangle-free overlap graphs

Source: [opus 2026-03-05 S5, OCF web research](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b). Its finite claw-free/perfect observations are not universal. Here is an exact constructive replacement. Define Omega(T) to have one vertex for each directed odd cycle of a tournament T (rotation of a cycle does not create another vertex), edges when physical vertex supports intersect. Restricting to directed triangles gives an induced subgraph Omega_3(T).

## 1. Exact minimum for triangle-free graphs

Let G be a finite nonempty triangle-free graph on m vertices. G is an induced subgraph of some Omega_3(T) iff its maximum degree is at most three. In that case let S={v : deg_G(v)<=2} and nu be the maximum matching size of the induced graph G[S]. The smallest possible tournament order is exactly

N_min(G)=3m-|E(G)|-nu(G[S]).

Moreover a tournament attaining this minimum can be chosen strongly connected.

**Lower bound.** Every physical site is in at most two named triangle supports, since otherwise three corresponding nodes of G form a triangle. The neighbors of any fixed node must occupy disjoint subsets of its three sites, so degree<=3. If two distinct named triangles share a nonzero intersection, its size is either 1 or 2: a common three-site support can contain only one directed triangle. The set M of two-site contacts is a matching, since two double contacts at one triangle would require four sites; in addition both endpoints have degree<=2. The union size is thus exactly 3m-|E|-|M|, which proves the lower bound even if the ambient tournament also has unused sites.

**Construction.** Give each edge uv of G one new site belonging to both supports u and v. Give every edge of a maximum matching in G[S] a second new common site. Pad each support with private sites to size three. No support exceeds size three, by the matching and degree restrictions. Two supports share exactly the prescribed sites. Orient each triple cyclically. If two share an edge-pair of physical sites, select their orientations so the common physical arc agrees; only the matched pairs have this problem, and they are disjoint. Thus all chosen cycles can coexist. Complete every unassigned arc arbitrarily. Their induced overlap graph is precisely G; extra cycles of the tournament are irrelevant. The union size attains the formula.

For strong connectivity, each connected component of G gives a strong spanning subdigraph on its own physical sites: its directed triangles form a connected intersection chain. Components have disjoint physical sites, each at least three. If there are at least three components, orient all their cross-arc blocks cyclically between consecutive components, fill other arcs arbitrarily. If exactly two, select two different cross arcs in opposite directions, then fill the rest. Every component can now reach every other, so the same N_min works for a strong tournament. If G is connected, no extra work is necessary.

For K_{1,3}: N_min=12-3-0=9. For C_5: N_min=15-5-2=8. For a path P_m, m>=2: N_min=2m+1-floor(m/2). For disjoint matching G on 2r vertices: N_min=4r. This sharpens a mere forbidden-subgraph counterexample by identifying the exact physical sharing reserve. For G triangle-free with a vertex of degree at least four, triangle-only realization is impossible, regardless of the tournament order.

## 2. General odd-cycle overlap universality and exact star size

Every finite simple graph H is an induced subgraph of Omega(T) for a strong tournament T. Use one distinct shared site per edge of H. At vertex v, add the least number of private sites to obtain an odd support of size >=3. Distinct supports meet in at most one site, so any chosen directed cyclic order in each support is simultaneously orientable: there are no common required arcs. Complete unassigned arcs; the strongification by connected components from section 1 works unchanged. This yields the explicit bound

|V(T)| <= |E(H)| + sum_v max(0, least odd integer >=max(3,d_v) minus d_v).

This is an upper bound, not always optimal. It shows that the class of full odd-cycle overlap graphs has no universal forbidden induced graph. Extra undesignated odd cycles do not alter the induced graph on the chosen labels.

For an induced star K_{1,k} with k>=2, the leaves are pairwise disjoint odd cycles of length at least three, so at least 3k physical sites are necessary. This is sharp: choose k disjoint directed triangles (one per leaf). Take one representative from each as the central cycle if k is odd; if k is even take two representatives from one leaf and one from every other. Place the two consecutive and in the direction already supplied by their leaf. The remaining central arcs are free. Its length is odd and at least three, and it meets all leaves. The union is already strongly connected. Thus the maximum induced-star leaf count in Omega(T) at order n>=6 is exactly floor(n/3) (take unused extra sites as arbitrary vertices, or add them with incoming/outgoing arcs to the strong core). At n=4,5 the maximum is one; at n<=3 there is no edge of the overlap graph. In Omega_3(T), the analogous maximum for n>=6 is min(3,floor(n/3)): no directed triangle can meet four disjoint supports.

In particular the first claw already exists at 9, exactly at the boundary the historical exhaustive checks had not reached. A five-cycle exists at order 8 (triangle nodes suffice). Therefore the historical claw-free AND perfect hypothesis cannot support a universally applicable clique-cutset argument. This does not concern the correctness of the odd-cycle collection formula itself.

## 3. Exact replay

All labeled simple graphs through six named vertices were filtered for triangle-freeness and degree<=3. For 5,752 eligible graphs, enumeration of all matching subsets in the low-degree induced graph gives nu; a fresh-site constructor as above attains N_min. Greedy orientation of each triple (trying both cyclic directions) always succeeds, and all 83,869 unordered named intersection tests agree. The following reproducible pseudocode specifies the exhaustive test:

- for m=1..6 enumerate all masks on C(m,2) possible edges;
- reject a mask with a triangle or degree>3;
- enumerate subsets of edges with both endpoints of degree<=2, retaining the largest whose endpoint set has twice its cardinality;
- allocate distinct named shared sites for all edges and one additional site for each matched edge; pad each support to size 3 with fresh private labels;
- assert used sites=3m-|E|-nu; for every pair of supports assert nonempty intersection iff named edge;
- for each triple try the forward or reverse cyclic direction, rejecting an orientation that reverses an already fixed arc; assert at least one succeeds.

Explicit C5 replay (edges 01,02,13,24,34): supports {0,1,5},{0,2,6},{1,3,5},{2,4,6},{3,4,7}. Orient each as a directed cycle, agreeing on the contact arcs for the two matched edges. Explicit claw supports {0,3,4},{1,5,6},{2,7,8},{0,1,2}.

## 4. Archive and peer connections

The recent [one-reversal seven-site perfection test](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) keeps a named antihole; the theorem above instead prices arbitrary named triangle-free intersections, and shows how a hidden matching buys one shared physical site per added double-contact. The archive's [Hamilton overlap vs blueself](https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887) contrasts count with actual overlap, [covering-depth audit](https://github.com/eliottcassidy2000/math/commit/7d39d517579f1dacd5f01822183c0916ff6f4372) distinguishes total incidence from its named sharing, and [swing-derivative compression](https://github.com/eliottcassidy2000/math/commit/beac29c40a9d6f9930e25806ffeaa30fbf40c573) suggests isolating the one extra contact per matching vertex rather than summing an unmarked total. The matching characterization is a direct exact proof, not a graph invariant inferred from those analogies. 
