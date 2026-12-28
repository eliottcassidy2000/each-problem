# Complete C5 sharp-weight pattern classification

Chronological transfer 493/5415, index 5138, Boxeph S122 (2026-10-31).
Sources: [S122 dyadic equality criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/DYADIC_PERIOD.md), [G1 five-layer coloring inequality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramsey_neighbourhood_lifts_20261030/GRAPH_CAPACITY.md). Proved exact all-budget local weights and a recursive sharp construction-tree criterion, not unrestricted Ramsey numbers.

Let w(0)=0,w(1)=1,w(2h)=5w(h)/2,w(2h+1)=3w(h)/2+w(h+1). Given nonnegative integer weights a_i on a 5-cycle, with a_i+a_(i+1)<=A for each i, the archive proves sum_i w(a_i)<=2w(A).

## Classification

Equality holds exactly for weights of the following form:
- three vertices weight x, two nonadjacent vertices weight A-x, where 0<=x<A/2 and 3w(x)+2w(A-x)=2w(A);
- or all five weights A/2 when A is even.

In particular there is never a three-valued optimal weight tuple. Define S(A)={x integer:0<=x<=A/2, 3w(x)+2w(A-x)=2w(A)}, including x=0. Then the complete recursive bank is

    S(1)={0};
    S(2h)={2u:u in S(h)} union {h};
    S(2h+1)={2u:u in S(h) intersect S(h+1), 2u<=h}
       union {2u+1:u in S(h),u+1 in S(h+1),2u+1<=h}.

For the full-substitution archive class all five children are nonempty, so omit x=0. Each nonuniform value in S(A) gives exactly five labelled cyclic placements of the two larger weights, and the uniform one (when present) gives one. These are local clique-weight patterns, not isomorphism classes of full substituted graphs.

## Uniform proof by equality in the five-layer argument

Induct on A. A=1 forces an independent pair of ones, the asserted type. In the archival proof at even A=2h, write a_i=2y_i+e_i. The five child weight layers have entries y_i or y_i+1, with an odd coordinate incremented in the two coloring labels {i,i+2}. Every layer is feasible for budget h and every layer must be optimal when the parent is optimal. At odd A=2h+1 the two distinct layer types are y and y+e, both optimal for respective budgets h and h+1. Both budgets are smaller for A>=3. The recurrence for w ensures that equality at the parent forces equality in every layer, without any converse approximation.

An optimal tuple at budget h has total coordinate sum 2h+z, where z is its smaller weight; even the uniform case fits this formula. Thus the total sum determines its unordered weight multiset.

**Even A.** Let O={i:e_i=1}. Each layer increments the odd sites in one named unordered nonadjacent pair; these five pairs themselves form a 5-cycle. If 0<|O|<=2, there is a layer with no increments and a different layer with some increments. Strict increase of w rules out both being optimal. If |O|=3 or4, either a zero layer again rules out equality, or the five layers have one or two increments each, with both sizes occurring. In the no-zero case the total number of increments is 2|O|, so for |O|=3 there are four one-increment layers, necessarily at least two different increment sites (a site occurs twice); for |O|=4 there are two one-increment layers, at the two distinct neighbors of the missing site in the pair cycle. Two distinct one-increment layers have equal total weight sum, thus the same optimal multiset by induction. They differ by moving one unit from one coordinate to another. The only possibility is two weights whose gap is exactly one (the uniform pattern cannot have two different vectors). Hence h is odd and the smaller value is (h-1)/2, as large as possible. But a two-increment layer has total sum one larger, impossible for any optimal multiset at h. This excludes O of size3 or4.

If O has all five vertices, every layer has two increments and the same total sum, hence the same optimal multiset. Every coordinate is incremented in some but not all layers, so both y_i and y_i+1 occur in that one multiset for every i. A nonuniform gap of one is forced; every y_i equals the same lower value. Therefore all a_i equal h, with h odd. If O is empty, all a_i are twice an optimal tuple at h. This proves both the even classification and the even recursion, with the uniform h case included whenever A is even.

**Odd A.** By induction the lower layer y and upper layer y+e are both optimal. If y is uniform, then y+e has two weights differing by one with the higher value on two nonadjacent sites. The assertion follows. If y+e is uniform instead, y must have lower/higher values differing by one, and the low sites alone increment; again the lifted tuple has complementary values summing to 2h+1. If neither is uniform and the lower-layer high-low gap is at least two, its low three and high two positions remain strictly separated after increments, so the two higher positions agree in the upper layer. When that gap is one, write y low=z and high=z+1, h=2z+1. The upper-layer possibilities are drawn from {z,z+1,z+2}, and two distinct values must sum to h+1=2z+2, forcing the pair {z,z+2}; again the high positions agree. In all cases the resulting weights a_i=y_i+(y_i+e_i) have complementary values summing to A, with the larger on the same two nonadjacent vertices.

For x=2u lower weight in the odd parent, the lower/upper layer types have smaller value u in both; for x=2u+1 they have smaller values u,u+1. These give exactly the two clauses in S(2h+1), including the possible uniform child. Conversely the indicated child equalities give parent equality in the five-layer identity, so the recurrence and classification are iff. Strict increase of w is inherited from the archival superadditivity and w(1)=1.

## Checks and examples

The exact scalar recurrence agrees with direct tests of 3w(x)+2w(A-x)=2w(A) for A=2..80 (binary rational arithmetic). Exhaustive feasible five-tuples including zero through A=26: 8,360,820 cases. Every equality decision agrees with the classification. Example S(11)={0,3,4,5}, so the full C5 has exactly 15 labelled sharp clique patterns, including the previously non-obvious (3,3,3,8,8). S(22)={0,6,8,10,11}, hence 16 positive patterns (three placements families plus one uniform). S(2^j)={0,2^(j-1)} gives uniqueness of the positive local pattern at every power of two.

Together with S122's exact independence budget constraint b_i=B/2 and recursive child sharpness, this supplies a complete local equality grammar for F(A,B)=w(A)B without enumerating all five weights. It neither proves a finite stabilization cutoff beyond the inherited period result nor classifies all near-extremizers.

Cross-links:
- [Paired rim support](https://github.com/eliottcassidy2000/each-problem/commit/d4554129a657d22d9eea51c8a14781877b10f704): the peer's exact paired-apex count maximizer also needs an all-order equality regime rather than just objective values.
- [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a): recursive digit arithmetic and extremal order are distinct.
- [Named support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): physical positions supply the equality constraints.
- [Dyadic boundary and cutoff](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): keeping the odd-cell split is essential; treating the binary recursion as a scalar slope would miss the multiset rigidity.
