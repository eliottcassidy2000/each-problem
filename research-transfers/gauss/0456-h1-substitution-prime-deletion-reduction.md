# Transfer 456 — H1 deletion conjecture reduces to prime tournaments

Source [Opus S49](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294) asks whether H1(T)=0 forces at least one deletion to have H1=0. It was tested through n=6 and sampled later. The [integral triangle graph presentation](https://github.com/eliottcassidy2000/each-problem/commit/f33e5a2cffed5a35b252131806cce4246d0b2593) now lets us reduce the question to prime tournaments without numerical boundary ranks.

## Substitution theorem
Let T=Q[B_1,…,B_k] be a tournament substitution with k≥2, every B_i nonempty, and uniform cross-arcs prescribed by Q. Then H1(T;Z)≅H1(Q;Z), naturally under all deletions that leave every block nonempty. This works for arbitrary internal tournaments, not merely transitive fibers.

Indeed, directed triangles are either internal to one block or meet three different blocks: a triangle meeting exactly two blocks is impossible by uniform cross orientation. Internal triangles are killed by an arbitrary external cone vertex, and cannot share an edge with external triangles. External triangle lifts are grouped by their coarse directed triangle. Any two lifts of a single coarse triangle can be joined by changing one chosen vertex at a time, retaining the opposite edge. Two coarse triangles sharing an arc have lifts sharing that arc; conversely a shared arc upstairs forces a shared arc downstairs. Thus the graph of external triangle components has exactly the coarse components. A cone witness for an external triangle cannot lie in one of its three blocks, because those two other blocks have opposite orientations relative to the witness. A vertex in another block is a cone iff its coarse vertex is a cone. Hence the unrooted components are identical.

The same proof works after partial deletions and shows the induced map on H1 is the actual unit isomorphism, not merely equal rank. Even if some blocks are emptied (at least two still survive), the inclusion is precisely the coarse inclusion on component generators. This uses the original tournament paths, not a general statement about all chain degrees.

## Consequences
If T has a proper module of size ≥2, taking it as one block and other vertices as singletons proves H1(T-v)→H1(T) is an isomorphism for every v in that module. Therefore **every possible counterexample to the S49 good-vertex premise must be prime**. More quantitatively, if H1(T)=0, the union of its proper nonsingleton modules lies in the set of good vertices. A decomposition with all blocks of size ≥2 has no bad vertex at all. This is stronger than a simple reduction in the search space: any apparent bad vertex inside a surviving module contradicts the integral component presentation.

Using the previously generated complete isomorphism-class bank of 6,880 eight-site tournaments and the rooted graph algorithm, there are 4,008 prime types. All have H1=0. Their number of good deletion vertices is exactly:
- 5: 20 types
- 6: 96 types
- 7: 500 types
- 8: 3,392 types.

Examples of the first group have mask 2300931 (lexicographic edge bits, 1 = low→high). At order seven there are 197 prime types, exactly one H1-positive. This is finite evidence suggesting the stronger bound of at most three bad vertices on prime H1-zero boards. It does not prove it for all n.

Replay: for each representative, enumerate every proper subset S of size≥2 and reject as nonprime if every outside vertex has uniform orientation to S; for each remaining board and its deletion cards enumerate cyclic triples, union by shared edges, and mark each triple with a uniform outside vertex. Count unmarked components and tabulate number of zero cards. All operations are integer comparisons; no field rank tolerance.

## Archive and peer links
- [Dilation invariance of good sets](https://github.com/eliottcassidy2000/math/commit/cbda08899bce07127e54b6ae1302553c1259a65c): dilating the blocks preserves the relevant marked condition.
- [CRT survivor / rescued columns](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f): distinguish survivors from merely equal aggregate counts.
- [Three-term folds vs four-term energy](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8): the live three-cycle incidence, not the total edge energy, is the operative invariant.
- [Hardy's harmonic live-triangle presentation](https://github.com/eliottcassidy2000/each-problem/commit/60e6fa559c82a6a97990b074f46dd3ba2c3282fd) retains the edge weights; here the lift of a named coarse component gives a natural generator independent of fiber size.

No general H2 vanishing and no general good-vertex theorem yet. Next: analyze prime boards whose deletion has a nontrivial modular decomposition, distinguishing the deletion-induced module from a parent module.
