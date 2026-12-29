# S287: physical and chart simple supports coincide; generic metagraph is a cube to linear radius

Archive [S287 no Jaccard twins through n=7](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea). The following separates all-order support equality from typical local geometry and from a global twin-free conjecture. M=binom(n,2). Let the ordinary or converse-merged simple tournament metagraph have an edge between distinct classes if a physical arc flip realizes it.

## Every physical off-diagonal flip is chart-realizable

If two labeled tournaments T,U differ by reversal of one arc e and their ordinary classes are distinct, they possess a common directed Hamilton path avoiding e. Thus the existential fixed-spine wiggly graph and physical simple off-diagonal metagraph have identical supports, both ordinary and converse-merged. This does not identify their weights.

Proof: order the strongly connected components of T as its transitive condensation. A strong nonsingleton tournament has a spanning directed cycle: take a longest directed cycle; any outside vertex with mixed contacts can be inserted at a transition from in- to out-contact; all other vertices dominate or are dominated by the cycle. If both sets exist and there is no arc from the dominated set to the dominating set, strong connectivity fails; if such an arc exists, insert the two vertices together. If just one outside set exists and is nonempty, strong connectivity also fails. Therefore the longest cycle is spanning.

If e lies within a nonsingleton component, choose a spanning directed cycle there and break it to avoid e (if e is absent, any break works). Concatenate component paths in order. If e goes between nonconsecutive components, no Hamilton path needs it. If e goes between consecutive components, rotate a spanning cycle in either nonsingleton component to change the exit or entry vertex, avoiding the specified edge. The only remaining case is two consecutive singleton components. In that case reversing their connecting arc is precisely an exchange of their labels, since they have identical external contacts, so T and U are isomorphic. In every off-diagonal case we found a Hamilton path avoiding e; it remains directed after the flip. Relabel its vertices by their order to put it in the fixed spine chart. Conversely any chart flip is a physical flip. This proves the equality.

## Generic projection injectivity radius

Let T be uniform among labeled tournaments, or uniform conditional on the prescribed Hamilton spine. For each A>0 there is a constant C_A such that with probability ≥1−O(n^{−A}), the induced metagraph ball centered at [T], through radius
`r= floor((n−C_A sqrt(n log n)−2)/2),`
is isomorphic, via projection, to the induced radius-r ball in the full M-dimensional Hamming cube centered at T. The statement holds both ordinary and converse-merged. At radius at most (n+C_A sqrt(n log n)+2)/2 the projection fails to be injective. In particular the typical injectivity radius is (1/2+o(1))n. This uses the full physical cube rather than the pinned-spine b-cube, whose quotient is not generally a Markov lumping.

### Displacement proof

For an ordinary relabeling π, write d(T,πT) for Hamming disagreement of unordered arc orientations. If π is a transposition, the swapped unordered pair is always one discrepancy. All other affected pairs form external contact comparisons, giving distribution 1+2 Bin(n−2,1/2). In the pinned chart the same holds except when the two vertices have gap two: the intervening vertex forces a discrepancy pair, giving 3+2 Bin(n−3,1/2). These laws follow from independence of the free orientations: each external comparison has at most one pinned bit unless there is that unique common middle vertex. Hence a union over at most binom(n,2) swaps and the usual Hoeffding bound gives displacement ≥n−C_A sqrt(n log n) for all swaps with the claimed probability. For any single fixed swap the displacement also lies below n+C_A sqrt(n log n) with this probability.

For other nonidentity π, support s≥3. At least
`Q=s(n−s)+binom(s,2)−s/2=s(2n−s−2)/2`
unordered pairs are nonfixed by π (subtract the possible 2-cycle endpoint pairs). If Q_actual is the number of nonfixed pairs, their expected sum of disagreement indicators under uniform labeled T is Q_actual/2; fixed pairs swapped at their endpoints contribute extra deterministic discrepancies. Only Q_actual independent orientation bits affect this random sum; changing each bit affects at most two summands. Uniformly for s≥3 and sufficiently large n, Q_actual≥Q≥3n−O(1), and Q≥sn/2−s. Thus a threshold n is bounded away linearly from its mean (by at least a fixed multiple of Q_actual). Bounded differences yields Pr(d(T,πT)≤n)≤exp(−c Q) for an absolute c>0. In the pinned chart, only at most 2s spine bits incident with moved sites affect this sum; conditioning multiplies probability by at most 2^{2s}. Sum over at most n^s permutations for each s to obtain exp(−Ω(n)), uniformly.

For an anti-relabeling π followed by converse, displacement is M−d(T,πT). Under uniform labeled T its mean is at least M/2−n/4, since at most n/2 fixed endpoint-transposition pairs can cause extra discrepancy above M/2. Bounded differences over all M orientation bits gives probability exp(−Ω(n²)) of anti-displacement ≤n. Conditioning the n−1 spine edges and summing over n! permutations does not change this leading decay. Identity followed by converse has deterministic displacement M. These facts give the separation bound from all nontrivial relabeling and anti-relabeling images.

### Radius transfer

Any class path of length ≤r from [T] lifts to a physical cube walk starting at T: at each step relabel (and take converse if needed) the next physical witness to start at the current labeled representative. Thus projection of the physical cube ball is onto the quotient ball. If U,V in that ball project to the same class by a nontrivial relabeling or anti-relabeling π, the triangle inequality gives d(T,πT)≤2r. Likewise an extra quotient edge between two projected labels would imply d(T,πT)≤2r+1 for an appropriate π. Both contradict separation. Identity gives exactly the genuine cube edges. Therefore projection is an induced graph isomorphism through the given radius.

For upper bound choose the fixed transposition with displacement d≤n+C_A sqrt(n log n). On a Hamming path T→πT choose a midpoint U at floor(d/2) from T; put V=π^{-1}U. Then V is at ceil(d/2) from T and U,V have equal ordinary class. They are distinct because a transposition cannot preserve a tournament (it swaps the endpoints of its own arc). Hence injectivity fails by radius ceil(d/2), also for the converse merge.

### Jaccard and unlabeled sampling

For a typical center whose projected ball is an induced cube through radius at least three, any class with a common open neighbor is within distance two. At distance one the two cube vertices have no common neighbor; at distance two they have exactly two, and each has degree M since the full radius-one neighborhoods are inside that radius-three ball. Thus the Jaccard coefficient with **every distinct class** is either zero or 1/(M−1), and there are distinct classes realizing the latter. In particular such a center has no open-neighborhood twin. This does not claim that no exceptional twin exists at all orders.

The typical result also holds when a class is chosen uniformly from ordinary unlabeled tournaments, because the uniform labeled distribution's class size-bias differs from uniform unlabeled by O(n²2^-n) in TV: E(|Aut T|−1) has that bound by the signed pair-orbit argument in the [entropy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), and the Radon–Nikodym factor from the labeled law to uniform classes is |Aut T|/E|Aut T|. For converse merging the self-converse mass is exponentially small by the anti-relabeling bound (also under uniform unlabeled); merging ordinary pairs changes the uniform-law normalization by that negligible mass. Therefore almost every ordinary or merged unlabeled class has the same local cube property.

## Finite Jaccard replay

Canonicalize every chart word through all directed Hamilton paths and merge each ordinary canonical mask with its reflected converse minimum. Collect distinct nonloop class-edge pairs from all free flips. Compare intersections and unions of open neighbor sets for all distinct class pairs. The exact unique maximizers at n=5,6,7 are respectively:
- n5 J=4/6, masks 4 and13, H=9,13;
- n6 J=7/13, masks 42 and92, H=37,43;
- n7 J=5/14, masks 60 and663, H=69,75.
No J=1 occurs n3..7. Thus the archive's finite maxima are confirmed, but the all-order typical bound is much more precise: exceptional high-similarity pairs cannot characterize the generic metagraph geometry.

Three archive lenses: [sharp physical-versus-chart weights](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbaf21444640c9e31c29e29910b2f844a41d18db), [signed permutation support rank and dual rarity](https://github.com/eliottcassidy2000/proven-conjectures/commit/e75b628b10c6b0207c345c0e378b9d7f18887f67), and [Petersen diameter obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/c72cdfb0a4ce173f28963575c5b2202fd9b10457). The local Moore-type neighborhood is now a literal cube, with generic common-neighbor count exactly two; this is not an all-order statement of globally twin-free or Hamilton extremality.
