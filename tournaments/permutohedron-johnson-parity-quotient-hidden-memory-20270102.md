# The real coarse quotient of the permutohedron: parity positions, Johnson graph, and hidden memory

Chronological transfer 2561: [actual mac-mini S40 record](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) correctly identifies the folded cube as the complete-graph cut-space Cayley graph and the truncated octahedron as the S4 permutohedron. It does not supply a map from one to the other, and transitive tournaments are not generically pure cut switches of a fixed transitive order. The following literal parity observer gives the structural relationship and an exact information loss.

## 1. Permutohedron to the balanced cut layer

Take labeled permutations pi of 1,...,n with adjacent-transposition edges. Put k=floor(n/2) and E(pi)={labels in even positions}. There are binom(n,k) fibers of size k!(n-k)!. Every adjacent swap exchanges one label in E and one not in E, so the graph on distinct fibers is EXACTLY Johnson J(n,k): every one-element exchange is possible by arranging the two named labels adjacently. The number of edges between any two neighboring fibers is

k!(n-k)! * (n-1)/(k(n-k)).

For fixed source fiber all cross-label pairs occur equally often as adjacent pairs by independent permutations of labels inside the two position-parity classes. There are n-1 edges per source permutation, all leave the fiber, giving the formula.

This observer also has an exact inversion-boundary interpretation. Let I(pi) be the undirected inversion-edge indicator relative to the identity order, and boundary over F2 be degree parity. At label i at position p, the incident inversion count is (#smaller labels after)+(#larger labels before) congruent to i+p mod2. Hence boundary(I(pi))=E(pi) symmetric difference E(id). In K_n, the cut of a subset X has vertex-boundary n*1_X+|X|*1 mod2. For odd n the even vector above has the canonical cut representative delta(E(pi) symmetric difference E(id)); up to translation the observed subsets form the balanced cut layer of the folded cube, and Johnson adjacency uses two vertex-star moves. For even n all cut boundaries are constant, so a general inversion boundary cannot be so represented. This is an explicit reason the unconditional cut+cycle splitting does not supply the missing map.

At n=4 this quotient is the six-vertex octahedral graph J(4,2), with four fine states per vertex and three fine edges per adjacent fiber pair; it is not the eight-vertex folded 4-cube. At n=5 the image has ten vertices, while the folded 5-cube/Clebsch graph has sixteen. If one identifies balanced cut subsets with their complements at even order the further quotient is folded Johnson, not the whole folded cube.

## 2. Hidden memory on the projected walk

Start a uniform random permutation, choose a uniformly random adjacent transposition at every step, and observe only E(pi). Its one-step conditional law given the current observation is uniform among the k(n-k) Johnson neighbors (by the fiber edge count and stationarity). Nevertheless the observed process is NOT Markov for n>=4. Its actual two-step return probability to the original observed set is 1/(n-1): to undo the first membership exchange, the second swap must use exactly the same two labels, which remain together at the original adjacent index. A uniform Johnson Markov chain would return with probability 1/[k(n-k)]. These differ for n>=4. Even a stationary single-step quotient law is therefore insufficient to infer two-step dynamics; the invisible within-parity ordering carries predictive information.

## 3. Exact distance to a prescribed observer fiber

Fix one fine permutation and a target k-set E'. Let p_1<...<p_k be the current positions of those labels. Then the distance in adjacent swaps to the fiber E' is exactly sum_{i=1}^k |p_i-2i|. Indeed preserve the relative order of the E' labels and separately of all other labels; move the E' positions to 2,4,...,2k by swapping unlike membership types. Each swap changes the one-dimensional earth-mover cost by one, and standard monotone matching realizes the lower bound (move an out-of-place membership bit into the next required slot). Swaps of identical types cannot help. Thus the cost may depend on the full fine state even when the Johnson distance of two fibers is small. The maximum of this fine-to-fiber distance over all choices is k(k+1)/2: putting all E' labels first attains it. For the upper bound write p_i=i+x_i with 0<=x_1<=...<=x_k<=n-k. The convex sum |x_i-i| is maximized at a step vector with all initial x=0 and remaining x=n-k, by expressing the vector as a convex combination of such step vectors. The resulting quadratic in the step position is convex, so its maximum is one of the endpoints, at most k(k+1)/2.

## 4. A different quotient: transitive switches are exactly rotations

In a transitive source tournament, mark a switch cut by a binary word along its order. If the word contains a pattern 010 or 101 on three positions, their switched arcs form a directed triangle. If it has no such pattern then it has at most one transition and switching simply rotates a prefix past its complement, preserving transitivity. Hence exactly n distinct transitive tournaments in its switching class remain transitive, the n cyclic rotations of the original order. Transitive orders have (n-1)! switching classes, precisely cyclic orders; a general adjacent transposition is not itself a cut switch. This distinguishes the circular-order walk from the cut-space Cayley walk.

For runner phases the full cyclic-order movie, even with every time of relative collision recorded, is invariant under translating all speeds by a common integer: all positions rotate together at each time. The observer-safe set is not. For example {1,...,13} and {2,...,14} have identical relative motion and cyclic order, but at t=1/14 the first is safe and the latter has a runner on the observer. Their full safe measures differ (0 versus 3/49, in the [exact translated-ray theorem](https://github.com/eliottcassidy2000/each-problem/commit/b50371b5b68cb74ed2dd6b33a0f24e17b39d1628)). Thus cyclic-order data or any function merely of that data cannot determine the observer-safe set. Simultaneous resonances and crossings of the observer require their own marks.

## Exact replay

All permutations through n=8 were enumerated, checking inversion degree parity and the named edge count between every distinct parity fiber (316,644 actual adjacent-swap checks). For n=3,...,8, the number of fibers, size, and uniform neighboring-edge multiplicity are respectively
(3,2,2),(6,4,3),(10,12,8),(20,36,20),(35,144,72),(70,576,252).
Separately all switch subsets modulo complement for every transitive order through n=6 were tested by its switched outdegree vector; 25,176 tests confirmed transitive iff the cut word has at most one transition. The proofs above apply to all n.

This is a marked graph-quotient and information-loss theorem. It does not identify H as a cut-side or cycle-side invariant, solve any odd-cycle count conjecture, or establish LRC.
