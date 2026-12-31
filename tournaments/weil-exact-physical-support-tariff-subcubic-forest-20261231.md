# S9: exact physical support tariff for every induced subcubic forest of directed triangles

Transfer797 / manifest29, opus:2026-03-05:S9, actual [fb48e011](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c), draft zero-free-subdivided-claw-research.md and source diff read. S9 obtained the claw threshold n=9 and the once-subdivided claw threshold n=12 empirically; it asked for the growth of general subdivided claws. The exact answer is a physical matching tariff, and applies to all induced forests.

## Theorem

Let F be a finite simple forest on v graph vertices, c components, and degrees d_i. Write K for the subgraph induced by vertices of F of degree at most two, and nu for the maximum matching size of K. If max d_i>3, F cannot be induced in the directed-triangle intersection graph Omega_3(T) of any tournament. Otherwise the smallest number of physical tournament vertices allowing an induced copy of F is exactly
  N(F)=2v+c-nu.
Moreover the minimum-support representations, up to relabeling of the physical sites with F's vertices kept named, are indexed exactly by maximum matchings of K.

### Necessity

For each graph vertex i let A_i be its distinct cyclic triple. In an induced forest, a physical site can belong to at most two triples (three would give a graph triangle). Each pairwise intersection is nonempty iff the corresponding forest edge exists; neighboring edge intersections at a vertex are pairwise disjoint. Hence d_i<=3. On an edge the intersection size is either one or two, since distinct directed triangles cannot have identical support (a tournament has at most one cyclic orientation per triple). A double intersection cannot meet a degree-three vertex; two double intersections cannot meet at any degree-two vertex. Thus the set M of double edges is a matching in K.

The union size is exactly 3v-(v-c)-|M|=2v+c-|M|. This proves the lower bound. Unused physical sites do not help an induced copy.

### Construction

Choose any maximum matching M of K. Allocate one fresh site to each forest edge not in M and two fresh sites to each edge in M; put all these sites in the two endpoint triples. At graph vertex i, add 3-d_i-1_{i incident M} private sites. This is nonnegative (also for isolated vertices), so named triple supports are distinct and have exactly the prescribed intersections.

Root each forest component. Orient the root triple cyclically. Moving away from the root, if the child shares two sites with its parent, orient its cyclic triple in the unique direction that agrees with the already prescribed shared arc; if it shares one, either cyclic orientation works. No other previously processed triple can share an arc with the child, because the intersection graph is the forest. This produces consistent directed arcs on all named triples. Orient all still-free pairs arbitrarily to complete a tournament. Its induced Omega_3 card is precisely F, independent of all those free arcs. The count of physical sites attains the lower bound. Relabeling sites does not change the named double-edge matching, and for fixed matching the edge ownership and private-site multiplicities completely determine the support family. This proves the claimed classification.

## Subdivided claws and paths

For a claw with arm lengths L_i>=1 (edges, not subdivisions), center degree3 bars all first incident edges from doubling; on each arm the remaining L_i vertices form a path and maximum matching floor(L_i/2). Therefore

  N = 3+sum_{i=1}^3 [2L_i-floor(L_i/2)].

In source notation S_(a,b,c) use L=(a+1,b+1,c+1). Equal arm lengths 1,2,3,4,5,6 give minimum n=9,12,18,21,27,30 respectively. Thus the first two observed values agree, but the extrapolated 'three sites per additional subdivision layer' does NOT hold: increments alternate 3 and 6. Longest equal arms grow as 2n/9+O(1), not a logarithm. For an ordinary path of k graph vertices formula N=2k+1-floor(k/2). For arbitrary forests just sum over components. This is an exact threshold in Omega_3, not a claim about larger odd-cycle occurrences.

## Exact probability and counting tariff

For a fixed minimum-support realization of the named triples, exactly 3v-nu physical arcs are prescribed (each double edge shares precisely one pair). For the cycle orientations there are exactly 2^(v-nu) possibilities: only double edges link orientation choices; each forms a disjoint pair, leaving one binary choice for that pair. Therefore the probability all named triples are directed cycles in a uniform random tournament is exactly
  2^(v-nu) / 2^(3v-nu) = 4^(-v).
This works for any such forest support realization, not only minimal ones. The apparent gain in shared arcs cancels the orientation constraint. Conditional on the named event every other arc remains fair and independent.

With v graph vertices named on a physical ground [N] and N=N(F), the exact number of support families is
  N! sum_{M maximum matching of K} 1/[(2!)^|M| prod_i (3-d_i-1_{i incident M})!].
Indeed divide by permutations of the indistinguishable two-site edge labels and private sites only. The corresponding expected number of these named realizations in uniform T_N is that count divided by 4^v. On n>=N multiply by binom(n,N) for all minimal supports. Nothing here treats different realizations as independent events.

## Distinguish full Omega from Omega_3

Every finite simple graph G IS induced in the full odd-cycle conflict graph Omega(T) of some tournament. Allocate one site per graph edge, then enough private sites at each graph vertex to bring its support size to the smallest odd integer >=max(3,degree). Name an arbitrary cyclic order on each such support. Intersections have size at most one, so prescribed arcs never conflict; complete all other arcs arbitrarily. This proves the universality assertion *for full Omega*. For Omega_3 it is false already for the induced K1,4 (four disjoint leaves cannot all meet a triple). Hence the source's discussion of forbidden-subgraph methods needs the distinction between actual triangle intersection graphs and full odd-cycle occurrence graphs. The construction does not prove or disprove universal real-rootedness of the FULL independence polynomial.

## Exact replay

Enumerated every labeled subcubic tree on 2..7 graph vertices by Prüfer words: 1,3,16,120,1170,14070 respectively, 15380 total. Exhaustively enumerated possible double-edge masks, chose a maximum legal matching, allocated the sites, oriented the literal triples by rooted traversal, and tested all 314326 marked pair intersections. All pass. The counting proof is independent of this finite verification.

Three archive lenses: [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named support counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare Cauchy's [minimum-bank matching inventory](https://github.com/eliottcassidy2000/each-problem/commit/f5873cc196164cc7409ee9dab1923de11fed577f): a matching here prices the literal overlap savings, not the number of edges in the graph abstraction. Also complements Euclid's 27-site general forbidden-deck localization. No all-order real-rootedness conclusion or Chan–Pak coverage.
