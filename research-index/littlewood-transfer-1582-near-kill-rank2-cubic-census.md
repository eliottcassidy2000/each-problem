# Transfer 1582 — exact rank-two deletion-kernel classification and real-root failure bank

Source: [Codex S355 Residue Calculus Theses + Deletion-Rank Features](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60253), actual index 1318/raw 1319; [Residue Calculus Theses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/residue-calculus-theses.md) and the near-kill rank-2 test HYP-1785. The source proposes searching order-nine real-root failures with the two-survivor high-rank filter. Here is the complete structural filter and exact marked taxonomy at that first cubic order.

## 1. The deletion kernel is an ordered word in two triangles and singletons

Let T be a tournament with a distinguished vertex v such that T-v has exactly two odd simple directed cycles, and their vertex supports are disjoint. Each must be a directed triangle: any longer directed cycle has a nontransitive induced tournament on its support and hence contains a directed triangle distinct from the longer cycle. This third odd cycle would contradict the hypothesis.

Each of the two triangles is a homogeneous module in T-v. Indeed an outside vertex with mixed edge directions into a directed triangle creates a directed triangle with two of its vertices: traverse the triangle to find an arc from an outneighbor of the outside vertex to an inneighbor. This would be a third triangle. Thus all outside contacts to each triangle are uniform. Between the two modules the contact is uniform as well (apply both homogeneity properties). Contract both to singleton representatives. The quotient contains no directed triangle, since lifting one would create a third triangle in T-v. A triangle-free tournament is transitive. Consequently T-v is an ordinal join of exactly two directed 3-cycles and n−7 singleton spectators in some order.

Conversely every such ordinal join has precisely the two disjoint odd cycles: no directed cycle crosses the ordered join, and each directed triangle has exactly one cycle modulo rotation. This is a complete iff structural description.

## 2. The exact polynomial in three integer counts

Let Ω(T) be the conflict graph on the individual odd directed cycles (rotations identified), edges when their vertex supports meet. All cycles through v form a clique. Let L_j, j=0,1,2 count those through-v cycles that avoid precisely j of the two old triangles. Write L=L0+L1+L2.

An independent set in Ω either uses no through-v cycle (giving (1+x)^2), or exactly one, and then any subset of the old triangles it avoids. Therefore

I(Ω(T),x)=(1+x)^2 + x [L0+L1(1+x)+L2(1+x)^2]
          =1+(L+2)x+(1+L1+2L2)x²+L2 x³.

When L2=0 it is real-rooted: quadratic discriminant (L+2)²−4(1+L1)=L²+4L0≥0. In particular n≤8 always real-rooted in this stratum because at most one singleton spectator remains when both old triangles are avoided, so no odd cycle through v avoids both.

For n=9 there are two spectators s,t in their ordered join, s→t. Precisely when v→s and t→v is L2=1; otherwise L2=0. Thus only 1/4 of labeled attachments can even give a cubic, and checking its discriminant classifies all the failures in the stratum.

## 3. A constant-width exact transfer for every order

A directed path through the deletion board traverses the components in their ordinal order, possibly skipping some. Count it by number of vertices via a variable z. For each component B of size k=1 or 3, let r be the number of vertices to which v points. The local polynomials for nonempty internal paths, internal paths starting in outneighbors of v, internal paths ending in inneighbors of v, and paths satisfying both, respectively, are A_B,B_B,C_B,D_B.

For a singleton (k=1), these are z, r z, (1−r)z,0.
For a directed triangle (k=3), put f=z+z²+z³. They are 3f, r f, (3−r)f, 1[0<r<3](z²+z³). Each start in the triangle supports exactly one path at each of lengths 1,2,3 vertices; for mixed out/in contacts exactly one edge and one full triangle path starts in the outsubset and ends in the insubset.

Maintain F = generating polynomial of all paths beginning at a v-outneighbor and G = all paths beginning at a v-outneighbor and ending at a v-inneighbor, over the components scanned so far. Start F=G=0. For each component update, using the old F:

G ← G+F C_B+D_B,
F ← F(1+A_B)+B_B.

The first formula counts paths terminating in the current component; the second permits skipping, appending a nonempty local path, or starting there. Every cycle through v is a unique v-rooted word corresponding to one such directed path with an **even** number of vertices in T-v. Because the endpoint conditions exclude paths of one vertex, the count is (G(1)+G(−1))/2 with no empty-path term. Thus only evaluations at ±1 are necessary; no symbolic degree growth. For subsets of the two triangles removed, run the same transfer ignoring those components. Let L^{(A)},L^{(B)} be counts when each triangle is removed separately, L^{(AB)} both removed. Then L2=L^{(AB)}, L1=L^{(A)}+L^{(B)}−2L2, and L0=L−L1−L2. This is an exact O(n) number-of-arithmetic-operations algorithm for the cubic coefficients (integer bit complexity not claimed constant).

## 4. Complete order-nine marked census

The two identical triangle components and two singleton components have six possible ordered type words. An isomorphism fixing v preserves the ordered SCC list of T−v. Rotations act transitively on each triangle's subsets of any fixed size r, so a word plus each component's outneighbor count r classifies marked boards exactly. The four r choices on each triangle and two choices on each singleton give 64 marked types per word, total 384. Each type represents binom(3,r1)binom(3,r2) labeled attachments to the ordered components.

Explicit polynomial discriminant: for a x³+b x²+c x+1,
Δ=b²c²−4ac³−4b³−27a²+18abc. Here a=L2, b=1+L1+2L2, c=2+L. When a>0 the real-coefficient cubic has a complex conjugate pair iff Δ<0; when a=0 the quadratic already has nonnegative discriminant. The exact census gives:

- CCss: 8/64 marked types fail, 40/256 labeled attachment masks fail.
- CsCs: 6/64 marked types fail, 22/256 labeled attachment masks fail.
- sCCs: 6/64 marked types fail, 22/256 labeled attachment masks fail.
- CssC: 8/64 marked types fail, 40/256 labeled attachment masks fail.
- sCsC: 6/64 marked types fail, 22/256 labeled attachment masks fail.
- ssCC: 8/64 marked types fail, 40/256 labeled attachment masks fail.

In total **42 of 384 marked isomorphism types** fail (186 of 1,536 labeled attachment masks). Within the a=1 slice there are 96 marked types (384 labeled masks); 42 fail. At least one cubic is genuine, e.g. type CCss, attachment r=(1,0,1,0), polynomial 1+49x+7x²+x³ with Δ<0.

Do not identify 42 with the number of unmarked tournament isomorphism classes, nor with all order-nine real-root failures. The marked near-kill condition is the scope.

Two independent computational paths: direct DFS over simple paths starting at v (1,536 masks) and the constant-width transfer over 384 compressed patterns, with binomial multiplicity, give identical counts (186/42). Independent reviewer reproduced direct enumeration and proved the structural filter.

## 5. Connections

- [Exact deletion kill](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/residue-calculus-theses.md), Thesis 3, separates a zero residue from the two-cycle obstruction. Here the shape is forced even when the apex creates very many cycles.
- [Interior no-revisit vs independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) explains why the component order lets path choices concatenate without repetitions.
- [First termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) distinguish accumulating finish events from carrying forward open prefixes; the F,G transfer literally separates these.
- [All-order overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) keeps named conflict information. Here residue cardinality alone fails, but three named avoidance counts completely determine the polynomial.

Open: classify signs of the discriminant for arbitrary spectator words and characterize the other n=9 failure strata, especially broad residue and homology ghosts. This result does not settle all real-rootedness classifications.
