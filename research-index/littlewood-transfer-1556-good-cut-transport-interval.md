# Good-cut support transport: exact distance interval and converse-bucket moments

Source: [Kind-Pasteur May29 S6, axiom-audited good-cut strengthening](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1). The archived Lean statement establishes the zero-or-at-least-two cut count and asks whether its count descends to converse-merged classes. This transfer gives the exact support descent, all distances between named support buckets, their complete generating polynomial, and a separate moments formula for actual class buckets. It does not claim a new Lean build or identify a support bucket with an individual isomorphism class.

## 1. The complete support descends up to reflection

Fix the path n−1->...->0. A cut k, 1<=k<=n−1, is good if some upward selected tile (i,j) has i<k<=j. Each tile covers the interval {i+1,...,j}, of length at least two. The upward arc plus the downward subpath is a directed cycle spanning these vertices. Hence a good cut lies inside one strong component. Conversely a nongood cut has every cross arc downward, so no strong component spans it. Every strong component is consecutive in the fixed Hamilton order: the SCC condensation is a transitive tournament, and a path must traverse its components in their unique order. Therefore the good-cut word consists precisely of the internal cuts of SCCs. Their ordered sizes determine the whole word, and the converse reverses it. In particular |A|=n−#SCC is an invariant of even the converse-merged tournament class. The run lengths of A are SCC sizes minus one, with singletons represented by no internal cut. Every binary support A with no maximal run of length one is realizable: select one full-span tile per nonempty run. This includes the empty support and explains the archived zero-or-two gap.

## 2. Exact ordered pair polynomial

For a set A of cuts write I(A) for all tiles whose intervals lie entirely in A. Put u(A)=|I(A)|=Σ_R binom(|R|,2), with R ranging over maximal consecutive runs of cuts. Arbitrary (even unrealizable) A is allowed in this formula. Let F(A,B;z) sum z^(Hamming distance) over ordered pairs of charts whose good-cut supports are subsets of A and B respectively. Then

  F(A,B;z) = 2^{u(A∩B)}(1+z)^{u(A)+u(B)−u(A∩B)}.

For a tile allowed on both sides the two equal selections and two unequal selections contribute 2+2z. A tile legal on one side contributes 1+z; neither contributes 1. Their independence proves the product. Invert the Boolean subset sums independently on A,B to get the complete exact-support transport polynomial

  W(A,B;z) = Σ_{X⊆A,Y⊆B} (−1)^{|A|-|X|+|B|-|Y|}
               2^{u(X∩Y)}(1+z)^{u(X)+u(Y)−u(X∩Y)}.

Its coefficient of z^d counts ordered pairs of charts with precisely the two named supports at distance d. It is symmetric; summing over all supports recovers 2^m C(m,d), where m=binom(n−1,2). Converse-word quotient is obtained by summing over the distinct reflected representatives of each word, not by doubling palindromes. This is an exact coarser quotient of the archival transport matrix, not the individual T-class transport.

## 3. Sharp minimum, maximum and EVERY intermediate distance

Let A and B be realizable supports (both have no singleton maximal runs). Define r(A|B) as the number of maximal runs of A that are not subsets of B. Let s_2(A,B) be the number of common maximal runs that are identical on both shores and have length exactly two. Between the exact fibers at A and B the possible Hamming distances form the integer interval

  d_min = r(A|B)+r(B|A),
  d_max = u(A)+u(B)−u(A∩B)−s_2(A,B).

The minimum lower bound is literal: each A-run not contained in B has a cut outside B, hence needs at least one selected tile illegal on the B side. Distinct runs cannot be covered by the same tile, and the analogous requirement on B is disjoint. To attain it choose on BOTH sides the full-span tile of each intersection run of length at least two. These common tiles cover every A-run contained in B (and vice versa). For each remaining run on either side choose its full-span tile exclusively on that side. Exactly the counted exclusive tiles contribute to the distance.

For the maximum, the union of allowed tiles is the upper bound before subtracting any mandatory agreements. An identical common maximal run of length two has just one allowed tile covering it, forced on both sides; subtract one for each. To attain the bound, first choose every exclusive tile on its own side. That already covers every run of either support not contained in the other (its full-span tile is exclusive).

For any run of A strictly contained in a larger maximal run of B, give its shared tiles to A only; B's larger run is already covered by its exclusive full-span tile. Do the symmetric operation. These prescriptions cannot conflict: such containment runs belong to disjoint maximal-run intersection components. An identical maximal run of length at least three may be covered by its full-span tile on one shore and all proper tiles on the other (two length-(L−1) intervals already cover a run of length L). Thus every common tile in it can be selected on exactly one side. A common identical length-two run has its sole tile on both sides, as paid above. All remaining shared tiles may be assigned oppositely without losing coverage since both relevant runs already have exclusive full-span coverage. This attains the maximum.

Finally the exact support fiber at A is upward closed INSIDE its allowed tile set I(A): for two charts in that fiber, add tiles from their union and then delete until the other chart, keeping the same support. The product of the two fibers is thus connected by single coordinate flips. Distance changes by exactly ±1 at each step. Join the minimizing and maximizing pairs along this product graph, so every intermediate integer value is actually attained. No optimization over classes or enumeration of large tiling cubes is needed.

### Exact polynomial checks

Use the polynomial in §2 and two subset Möbius transforms, at each coefficient d, to check the interval endpoints and positivity at every interior coefficient. For n=3 through 7 the counts are:
| n | distinct realizable support words | ordered support pairs checked |
|---:|---:|---:|
| 3 | 2 | 4 |
| 4 | 4 | 16 |
| 5 | 7 | 49 |
| 6 | 12 | 144 |
| 7 | 21 | 441 |

All endpoints and all interior positivity tests passed; every distance layer also has summed count 2^m C(m,d). At n7 there are just 441 ordered support pairs rather than hundreds of millions of chart pairs.

## 4. Actual merged class bucket moment formula

Distinguish strongly connected components from self-converse classes. For an ordinary tournament class C define its physical fixed-spine size f(C)=H(C)/|Aut(C)|. It is multiplicative along the ordered SCC decomposition: paths concatenate through the SCCs; automorphisms preserve the transitive condensation's unique order and restrict independently on each component.

For a real moment exponent t, let

  A_t(z,u) = Σ_{strong classes C, including singleton} f(C)^t z^|C| u^(|C|−1),
  Q_t(z,u) = the same sum restricted to self-converse strong classes.

Formal coefficients of z are finite, including for t=0. The u-mark is the good-cut count (internal SCC cuts). Ordered SCC sequences give the unmerged class moment series M_t=1/(1−A_t). Self-converse classes are exactly sequences palindromic under converse on the individual labels; choose successive matching outer component pairs, and then an optional self-converse center. Since f is preserved by converse, paired components contribute f^(2t)z^(2|C|)u^(2(|C|−1)). Therefore

  S_t(z,u) = (1+Q_t(z,u))/(1−A_{2t}(z²,u²)).

Include the empty sequence convention for both series. A merged class is a singleton orbit under converse if self-converse, and otherwise a two-orbit. Its *actual* bucket size is f in the singleton case and 2f in the paired case. Hence the exact merged bucket-size moment series is

  B_t(z,u) = 2^(t−1) M_t(z,u) + (1−2^(t−1)) S_t(z,u).

This gives class counts at t=0, total physical chart counts at t=1, and the collision numerator Σ B_class² at t=2, all simultaneously refined by good-cut count. With t=1 the self-converse correction disappears, as it must: merging is only a partition of the physical cube. More generally the probability of selecting two mutually distinct charts in the same actual merged bucket is obtained from the t=2 and t=1 coefficients, not from support words alone. The formula reduces the distribution question to the strong-component catalogs, which are not assumed known in closed form.

## Connections and limits

Three archived roots: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [waggly hierarchy](https://github.com/eliottcassidy2000/math/blob/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c/01-canon/theorems/THM-1390-waggly-filtration-is-a-map-graph-hierarchy.md), [first return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The [peer's free ordinal-sum Hopf algebra](https://github.com/eliottcassidy2000/each-problem/commit/40e78c158069ab437f22fc58537d5e216b4f2522) also isolates the strongly connected atoms; here the recurrence attaches physical chart weights and converse symmetry to those atoms. The [score-fiber flow dictionary](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d52ed3c2e897cd087a24cf8be63e44bd75a7e59) reads the cut multiplicities, whereas the present register retains only their supports. This proves the archived good-cut descent and exact transport for that coarser register, not the full tournament metagraph edge distribution or general Chan–Pak.
