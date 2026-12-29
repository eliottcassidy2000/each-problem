# Quadratic-dimensional convex cubes in the tournament metagraph

Transfer 1219, [Opus S201](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc), treats the finite class graph as asymptotically dense and predicts bounded Gromov hyperbolicity. Average degree near N=binom(n,2) is not edge density near one. In fact, the **full simple single-arc-flip class graph, even after merging converses, contains enormous geodesically convex cubes**. This proves its four-point hyperbolicity grows quadratically. It is a metric result, not a claim about an algebraic building, moduli of curves, or the actual complement-line graph.

The random-core estimate extends [the marked wiring-fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/b05bad06e1db19422c20731995107d604431a7fd), but the vertices and all variable arcs in this new theorem are entirely unmarked after projection.

## Uniform random separation of relabelings and converses

Choose T with independent fair physical arc bits on n sites. For a permutation g with support size s>=2, at least M>=s(n-2)/2 unordered edges move as sets: among the s(2n-s-1)/2 edges touching the support, only the at most s/2 transposed pairs can be fixed. From the nontrivial cycles of g acting on edges, choose floor(l/2) disjoint consecutive comparison pairs in every cycle of length l>=2. There are B>=M/3>=s(n-2)/6 independent fair mismatch indicators in d_H(T,gT), since no two comparisons share an edge bit. Signs due to the orientation convention do not change their distribution. Hoeffding gives
```
P[d_H(T,gT)<=s(n-2)/24] <= exp(-s(n-2)/48).
```
Summing over <=n^s permutations per s proves with probability 1-o(1), simultaneously for all g≠id,
```
d_H(T,gT)>s(n-2)/24.                 (A)
```
For a converse alignment gT^op, if at least N/2 edges move, the same comparison argument with signs reversed gives B>=N/6, so the probability of distance <=N/24 is <=exp(-N/48). Otherwise at least N/2 edges are setwise fixed; at most n/2 are transposed pairs. The remaining fixed edges have both endpoints fixed pointwise by g, and incur a deterministic disagreement against the converse. For n sufficiently large there are more than N/24 of these. A union over n! alignments proves with probability 1-o(1) the additional condition
```
d_H(T,gT^op)>N/24 for every g.        (B)
```
No independence between different alignments is assumed.

## A physical flip cube survives the entire merged quotient

Fix ANY unordered-edge set S of maximum graph degree d<=floor((n-2)/100). Consider the 2^|S| physical corners T^a, a⊆S, with their images in the unlabelled, converse-merged metagraph. The same good T satisfies the following simultaneously for all eligible S and every pair of corners a,b.

For an ordinary alignment g≠id, edges not touching its support are pointwise fixed. On those edges the mismatch between T^a and gT^b is exactly the original mismatch between T^a and T^b. On the touched edges at most ds members of S occur, and the same bound holds for gS, since the support is invariant under g. Hence the touched-region distance is at least d_H(T,gT)-2ds, while the identity alignment has touched distance at most ds. Condition (A) makes the former strictly larger. For a converse alignment the full distance is at least d_H(T,gT^op)-2|S|, which by (B) is strictly larger than |S| because 3|S|<=3nd/2<N/24. The identity alignment thus uniquely minimizes distance for every pair of corners, and all corners are distinct rigid classes with no reversing symmetry.

The quotient graph distance is minimum Hamming distance over alignments (lift a shortest quotient path from the chosen first representative and project a minimizing Hamming path in the other direction). Every shortest path between two projected corners lifts to a Hamming geodesic ending at the identity alignment, and can only flip coordinates in a△b⊆S. It follows that the image is an isometric and geodesically convex literal cube Q_|S|. This includes the unmerged graph as well. For each n take a cyclic d-regular S with d=2 floor((n-2)/200): join cyclic offsets 1,...,d/2 in both directions. It has |S|=n floor((n-2)/200)~n²/200. Thus both class metagraphs contain convex cubes of quadratic dimension for every sufficiently large n.

## Hyperbolicity and the curvature analogy

For the four-point Gromov convention, twice δ bounds the difference between the largest and second-largest of the three pairwise distance sums on four vertices. In Q_D choose opposite corners 0,1 and the complementary characteristic vectors of a subset of floor(D/2) coordinates and its complement. The largest sum is 2D and the second-largest is 2 ceil(D/2), so δ>=floor(D/2). Since the embedded cube is isometric, the full class graph has δ>=floor(n floor((n-2)/200)/2) = Omega(n²). The diameter is at most N, yielding the matching O(n²) upper order (indeed, ordinary cube paths always project). Therefore δ=Theta(n²). The S201 prediction of asymptotic unit hyperbolicity is refuted. The fact that some cycles are short or some vertices have high degree does not erase these large flat pieces.

## Sharp refinement of the marked two-port question

For any **rigid** core T on k sites, define B(g)=sum over cycles of g of (length - length mod 2); this is the maximum Hamming mismatch between a binary wiring row and its permutation by g (alternation around each cycle, with one unavoidable agreement on each odd cycle). The following thresholds are exact in the ordered-marked, unmerged graph:
```
fiber is isometric for r ports iff d_H(T,gT)>=r B(g) for all g≠id;
fiber is isometric with every lifted geodesic wiring-only iff d_H(T,gT)>r B(g) for all g≠id.
```
For sufficiency, any alignment can save at most B(g) per port by triangle inequality, since d(w,gw)<=B(g). Strictness excludes all alternative endpoint alignments, giving convexity as before. For necessity choose r port words all attaining B(g) by alternation and compare wiring w with gw, holding interport bits fixed: intrinsic distance rB(g) by rigidity, while g alignment costs d_H(T,gT). If the latter is smaller, isometry fails. At equality, assuming isometry, it supplies an ambient shortest path using nonzero core edits. To show this path cannot stay in the fiber, note the intrinsic optimal length rB(g) is fixed, but the ambient geodesic can be chosen to flip core edges only, with zero changes in wires. If every intermediate core were isomorphic to T, this could in principle remain in the *induced set* (with moving core relabelings). Therefore strictness is necessary for the stronger statement that **every lifted geodesic uses only wiring flips**, not necessarily for induced-set convexity alone at equality. Precisely: the non-strict condition characterizes intrinsic-vs-ambient isometry; the strict condition characterizes that stronger coordinate-geodesic property. This distinction supersedes a naive equality-case convexity claim. For the typical random cores and all cube constructions above the strict guard holds.

## Three archive lenses
- [Klein S5, even-run Walsh geometry](https://github.com/eliottcassidy2000/math/commit/5726967785b8358c95b6552b6c9834ec04725d22) counts physical hypercube levels; here a full quadratic subset of the literal coordinates survives the quotient rather than merely its leading moment.
- [Opus S254, 24-cell to expander deformation](https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52) proposes polytope geometry is lost at large n. The explicit convex cube gives a contrary asymptotic geometric invariant (degree and expansion are different quantities).
- [Opus S143, parity-forced mirror breaking](https://github.com/eliottcassidy2000/math/commit/d55270b5a3560c0d0d1ed99a686e4b3124accfe7) uses a literal symmetry obstruction rather than mere periodic analogy. Here odd permutation cycles impose exactly one unavoidable wiring agreement per cycle.
- [Parmenides' injective one-apex half-word](https://github.com/eliottcassidy2000/each-problem/commit/f757e3d08f5ccf961c4d4468671278c8adb5d9a3) similarly shows deletion of a bounded nuisance register preserves a whole binary slice. This proof gives metric injection, not the peer's distinct-H injection or a density of Hamilton heights.

No inference about Chan–Pak, Collatz, Gauss-circle pointwise discrepancy, or a Bott-periodic topology is made.
