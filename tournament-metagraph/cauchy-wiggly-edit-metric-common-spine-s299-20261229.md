# S299: the wiggly graph metric is exactly the ordinary arc-edit quotient; simultaneous-chart equality has a separate common-spine condition

Source [S299](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) identifies the minimum chart Hamming distance with the shortest wiggly path and extrapolates equality of completion order and diameter. This note proves a different exact metric identification at every order, and isolates precisely the unstated requirement for the archived equality.

## Every nonneutral full arc flip is wiggly

Fix an ordinary tournament T and an arc e whose reversal changes the ordinary class (the same proof works if the merged class changes). There exists a Hamilton path of T avoiding e.

Proof by strongly connected components. T's strong components form a total order, with every intercomponent arc directed forward, and Hamilton paths concatenate paths through the ordered components. Inside a nonsingleton strong component, Camion's theorem gives a directed Hamilton cycle. Removing an edge of this cycle produces a Hamilton path with any specified start or end, and in particular avoiding any prescribed edge e (remove e if it belongs to the cycle, otherwise any edge). Between nonadjacent components e is never used by a Hamilton path. Between consecutive components, if one is nonsingleton, choose its endpoint away from e, using the Hamilton cycle. If both consecutive components are singletons, they are twins relative to every other vertex: swapping them implements precisely reversal of e. In that case e is neutral, contrary to assumption. This exhausts the possibilities.

In the chart using the avoiding Hamilton path as spine, e is an actual chord, and reversal stays in the same chart cube. Hence the ordinary simple wiggly metagraph equals the ordinary simple quotient of the *full* labeled arc cube by vertex relabeling. The converse-merged statement follows likewise. This also shows an unrestricted nonneutral arc edit always has a single-tile realization after choosing the spine afresh.

## Metric implication

Let d_edit(A,B) be minimum total differing unordered arcs over all relabelings of two tournament representatives (also allowing converse for merged classes). Since relabelings, and converse when included, act by isometries on the full arc cube, the quotient shortest-path metric equals d_edit: lift each step by an isometry aligning its start with the previous step's end; conversely use a shortest literal arc-flip path. By the theorem this is exactly the shortest wiggly graph distance.

Let δ(A,B) be the minimum distance in the chart Q_m when both representatives share its fixed spine. Then δ≥d_edit, and equality holds **iff some minimum full-edit alignment admits a common directed Hamilton path** in the graph of arcs on which the aligned pair agrees. Necessity: a minimum chart pair agrees on its spine. Sufficiency: choose a common Hamilton order and view both aligned tournaments there; every differing arc is a chord, so the chart distance is d_edit. This is the exact missing structural statement behind the archived equality. Isometry of the full cube alone does not supply this condition, because the fixed-spine cube is not acted on by arbitrary relabelings.

## Exact finite replay

I enumerated all fixed-spine words for n=4,5,6, took ordinary canonical forms (minimum bit mask under all permutations), then merged ordinary converse pairs. For each class pair compute min chart distance by comparing every pair of words; construct the distance-one graph and compute all-pairs shortest paths. Results (ordinary / merged):

n=4: 4/3 classes, diameter 2/1, maximum δ 2/1, no pair violating equality.
n=5: 12/10 classes, diameter 3/3, maximum δ 3/3, no violating pair.
n=6: 56/34 classes, diameter 4/4, maximum δ 4/4, no violating pair.
n=7 merged: 272 classes, diameter 7, maximum δ 7, no violating pair.

The n=7 replay enumerated all 32768 chart words, canonicalized using all permutations inside score groups, then for each class ran multi-source BFS in the actual chart cube to get min Hamming distances to every other class, and separate BFS in the class adjacency graph. All 36856 unordered pairs agree. This verifies the common-spine property for those finite layers; not a proof that it holds universally.

Consequently the maximum d_edit is the true wiggly diameter, while the maximum δ is the least complete simultaneous-flip order. Their equality holds in the surveyed orders. For general n it remains to prove the common Hamilton spine property under some optimal alignment, or produce a literal counterexample. The [entropy-scale typical δ theorem](https://github.com/eliottcassidy2000/each-problem/commit/26c6c1b0bc105e6df7ecd3275100064aac58c9ca) concerns simultaneous layers and cannot by itself identify their worst-case graph distance.

Three archive lenses: [perspective/class fibers](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [canonical SCC cut decoder](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). The [peer's one-return score decoder](https://github.com/eliottcassidy2000/each-problem/commit/87b1babc5f59325a5269965aaf6551115d117c72) retains actual SCC boundaries; here those boundaries explain which arcs can be avoided in a spine. No unrestricted common-spine theorem or Chan–Pak proof.
