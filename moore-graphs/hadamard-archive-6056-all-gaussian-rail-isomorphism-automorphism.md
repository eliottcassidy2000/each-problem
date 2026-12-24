# All Gaussian cubic rail covers: odd girth, exact short-cycle counts, and recovered arithmetic orientation

**Theorem.** Let N be odd>1 with a square root r of −1 modulo N. Write N=m²+n² with the corresponding primitive Gaussian spinor m>n>0 of opposite parity. Form G(N,r) from two N-cycles with steps ±1 and ±r, joined by equal-label spokes. Then:

- odd girth = min(N,m+n+2)=m+n+2, and exactly 2N shortest odd cycles, except N=5 which has 12;
- for N=13 or17 ordinary girth is 7: every spoke lies in four girth cycles, every rail edge in five;
- for every other N>5 ordinary girth is 8: exactly N girth cycles, each spoke belongs to four, each rail edge to two.

Thus for **every N>5 the spokes and the two rail components are intrinsic to the unmarked graph**, and its automorphism group has exactly 4N elements, the semidirect product C_N⋊C_4 with action by r (up to choice of generator). Distinct primitive Gaussian orientations give nonisomorphic unmarked graphs at every N, not just the first rehearsal at65. The number of such isomorphism classes is exactly 2^(ω(N)−1). At N5 the graph is Petersen and the special higher symmetry persists. This is a full graph reconstruction theorem for the specified family, not a Fermat-prime cutoff.

## Sources

- [65 double orientation Moore square covers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sixtyfive_double_orientation_moore_square_covers_20261209/README.md) distinguishes the degree jump at5 and the first arithmetic bifurcation at65 by odd girths 11 and13.
- [Second orientation Petersen65](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/second_orientation_petersen_65_20261209/README.md) gives the CRT sign-sheet count and twisted three-branch Petersen model.
- [S6053 square-sum pair entropy](https://github.com/eliottcassidy2000/each-problem/commit/664b538abba27d37782ea799b7222148c079c6ba) reads prime geometry from all marked Gram weights; here a different unweighted graph recovers the complete orientation with only short cycles. [Earlier Pythagorean rail diameter](https://github.com/eliottcassidy2000/each-problem/commit/d57dc74bb53c7e5ecada2edc49757209d1e295ea) keeps the same square-lattice metric.

## 1. Odd girth and shortest vector multiplicity

The Gaussian kernel lattice of (a,b)↦a+rb mod N has a square basis of two orthogonal vectors of length sqrt N, with absolute coordinate values m,n. Its covolume N and the congruence ensure this is the full kernel. For example, if r=m/n or −m/n mod N choose the corresponding sign on (m,n) to get a kernel vector; its quarter-turn is the second. Primitive spinors are coprime and n is invertible modulo N. Every nonunit coefficient vector in this basis has Euclidean length at least sqrt(2N)>m+n (strict since m≠n). Thus the only minimal L1 vectors are the four quarter rotations of a minimal spinor, each of cost m+n, both coordinates nonzero and sum odd.

Any mixed odd cycle uses an even number of spokes, and its signed step sums (a,b) in the two rails are in the kernel. Its rail length has parity a+b, so the sums cannot both vanish. It costs at least m+n+2, with equality only with exactly two spokes and a minimal vector, and no cancellation inside either rail segment. Each of the four vectors gives a simple mixed cycle by taking the two rail segments literally. All such cycles are parametrized by the start label and minimal vector; reversal represents each twice. Thus there are 2N. Pure rail cycles have length N; this is strictly larger for N>5, since m²+n²>m+n+2 except m=2,n=1. At N5 add the two pure cycles to the ten mixed ones.

Since the graph has 2N vertices and odd girth s+2, the unordered spinor is recovered by
    m+n=s,  m²+n²=N,
or {m,n}={(s±sqrt(2N−s²))/2}. Opposite roots specify the same primitive orientation (and the same undirected inner rail); different sign orbits in CRT give different unordered spinors. It follows that all their odd girths are distinct. The source counts one sign per distinct split prime modulo global conjugation, so exactly 2^(ω(N)−1) unmarked graph classes.

## 2. Ordinary girth and literal spoke recovery

A two-spoke simple cycle has nonzero step sums, since otherwise a rail segment would have to make a full return before crossing and repeat a vertex. Therefore its length is at least m+n+2. A cycle using at least four spokes has at least one rail edge between consecutive spokes, giving length≥8. For every N>5 there is a simple 8-cycle consisting of four spokes and successive signed rail steps +1,+r,−1,−r in their respective rails (the distinct labels form a parallelogram). Thus girth is min(8,m+n+2,N). The only cases m+n=3,5 are N5,13,17; all other primitive spinors have m+n≥7.

If N>17, every 8-cycle has four spokes and exactly four rail steps alternating rails. The step sums a,b are each −2,0,2; a nonzero lattice vector would cost at least m+n≥7, impossible. So the two occurrences on each rail have opposite signs. Pick an outer start label and a first outer step ±1, then inner ±r: there are 4N choices. Every undirected 8-cycle has exactly four such descriptions (one outgoing rail direction at each of its four outer vertices), yielding N cycles. By translations and the rail swap given below, each spoke belongs to four cycles and each rail edge to two.

For N=13 or17, the previous shortest odd-cycle parametrization gives all 2N girth-7 cycles. Total spoke incidence is 4N and total rail incidence is 10N. Uniformity by the same symmetries shows incidence4 for each spoke and5 for each rail. Thus local girth-cycle incidence distinguishes spokes at every N>5. For N5 this method deliberately fails: all edges belong to four pentagons, reflecting the real extra symmetry. Removing the intrinsically identified spokes leaves exactly the two connected N-cycle rails.

## 3. Exact automorphism group without an external classification

Translations of the common labels are automorphisms. Label negation preserves each rail; multiplication by r together with interchanging the rails is also an automorphism since r²=−1. Its square is negation, so the generated group is C_N⋊C4 of size4N. These maps are transitive on spokes and on rail edges (used in the counts above).

Conversely for N>5, every graph automorphism preserves the intrinsic spoke class and hence permutes the two rail components. One preserving the outer cycle acts on it as x↦±x+t, an ordinary cycle isometry; the matching forces the same label map on the inner rail. There are exactly2N such possibilities. One swapping rails acts on the outer cycle as x↦±rx+t in inner coordinates, and the matching again forces its action on the other rail. There are exactly2N of these. This proves no other automorphisms occur. In particular the symmetry jump at5 differs sharply from the arithmetic sign-sheet proliferation at65.

## 4. Finite checks

For every odd N≤301 and every r in the positive half representative range with r²=−1, construct the actual two-rail graph and enumerate its simple cycles of the predicted girth using the least vertex as starting point and one reversal orientation. All 47 graphs and 7,055 site-level edge-incidence controls agree. Independently enumerate shortest odd cycles in the 16 graphs with N≤100: N5 gives 12 and all others exactly2N. These are checks of the integral walk construction, not a finite extrapolation to the automorphism theorem.

The key distinction for the user's larger program is now rigorous: the degree-three template's Moore equality occurs only at five by the radius-two count, while every further primitive Gaussian orientation is recoverable from unmarked graph odd girth. Nothing in the intrinsic reconstruction forces a new orientation to arise at every future Fermat rung; a later Fermat prime would still have only one such class.
