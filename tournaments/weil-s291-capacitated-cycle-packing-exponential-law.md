# S291: Bounded cycle packing converts transitive inflation to a finite exponential polynomial

Transfer 661, index 5308, Session251 2026-11-11. [S251 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/SYNTHESIS.md), section 4, establishes the safe intercyclic inflation criterion and the Mersenne polynomial for packing number one. It explicitly asks for packing number two next. We extend its counting mechanism, not its separate five-core coverage conjecture.

## 1. The exact packing parameter is a capacitated triangle hypergraph

Let R have vertex set [q], and T=R[TT_(m_1),...,TT_(m_q)] with all m_i positive. Write kappa(T) for the maximum number of vertex-disjoint directed cycles (of arbitrary length). Let H_R be the 3-uniform hypergraph of directed triangles of R. Then
```
kappa(T) = max sum_e x_e
      subject to x_e nonnegative integers,
      sum_(e containing i) x_e <= m_i for each i.
```
Every directed cycle in a tournament contains a directed triangle on its own support: use a shortest directed cycle in its induced subtournament. Triangles in a transitive inflation always meet three distinct blocks, and their block triple is a directed triangle of R. A cycle packing therefore gives the displayed feasible multiplicities. Conversely, assign distinct physical vertices in each block to each incident triangle copy; every such assignment constructs disjoint triangles. This proves equality. The source safe inflation condition is the kappa<=1 case; the same hypergraph gives the admissibility test for each larger finite packing budget.

## 2. A universal finite register for all bounded packing budgets

Fix K and restrict the multiplicities to those with kappa(T)<=K. Each physical directed cycle splits uniquely into maximal transitive block runs around the cyclic order. Its projected cyclic word is a closed directed walk of R, consecutive letters distinct. If that word uses a particular template vertex i in s runs, cut the cycle just before each of those runs. Each segment closes to a directed cycle on its own vertices: the final vertex beats every vertex of block i by the projected closing arc. These s cycles are disjoint. Applied across a packing of physical cycles, this proves the total number of runs in EVERY one block is at most K. This allows repeated visits; simply pretending cycles never reenter is incorrect at K>=2.

Hence for each 1<=r<=K, enumerate ordered r-tuples of nonempty cyclic directed walk words in R with at most K occurrences of each vertex in total. This is a finite bank depending only on R,K (total length <=qK). For counting, use indexed words with a distinguished starting run, and divide by r! times the product of their lengths: a physical unordered packing of r cycles has exactly that number of orderings and root choices, even for periodic projected words.

For a fixed word tuple, choose a sign epsilon_j in {+1,-1} for each cycle to project onto odd length via (1-(-1)^length)/2. For block i there are l_i labeled runs carrying signs according to their cycles. Allocate any subset of its m_i physical vertices to the runs, using every run at least once; unselected vertices are allowed. Inside each run the order is forced by transitivity. The signed count is, by inclusion-exclusion on empty runs,
```
W_i(m_i; signs) =
    sum_(J subset [l_i]) (-1)^(l_i-|J|) (1+sum_(a in J) sign_a) ^ m_i.
```
Multiplying W_i over blocks, summing signs with coefficient product_j epsilon_j/2^r, and applying the rooting/order division therefore gives c_r, the exact number of unordered vertex-disjoint directed odd-cycle packs of size r. (For epsilon=-1 the factor weights parity negatively.) The cycle-packing expansion used in S251 is H(T)=sum_r 2^r c_r, c_0=1. This yields a finite rational-coefficient exponential polynomial in the coordinates b^m_i, with integer bases
```
1-K <= b <= K+1.
```
It is exact on the bounded-packing domain. In particular K=1 gives the Mersenne bases 0,1,2; K=2 needs bases -1,0,1,2,3. The terms with b=0 vanish because m_i>=1; the negative base is a genuine parity register. No rationality/continuity extrapolation beyond the domain is intended. This is a finite construction of the second packing term, not a criterion for attaining all integers.

## 3. Concrete second-packing family

Take R=C3 directed around three blocks of lengths (m,2,2), m>=1. The capacity parameter is min(m,2), and all cycles project to one or two full turns. Define
```
a=2^m-1, f=3^m-2*2^m+1, g=(-1)^m+1.
```
The one-turn odd cycles contribute (9a+1)/2 (each size-two block has 3 nonempty subsets, with signed count -1). A two-turn single cycle uses both runs in each block. An unsigned two-run assignment in the m-block is f, signed by total selected parity it is g, by the inclusion-exclusion formula. On each size-two block these counts are both 2. Root at a run in the m-block, and divide by 2 for its two choices, in addition to the odd-length parity projector: two-turn contribution =f-g. Thus
```
c1=(9a+1)/2 + 3^m-2*2^m-(-1)^m.
```
Two disjoint odd cycles must each have one turn; both vertices of each of the two small blocks are used, one per cycle. Both m-block groups must have odd size. Their signed inclusion-exclusion count is (3^m+(-1)^m-2)/4: the single-mark signed count is 2-2^m, the double-mark signed count g, and apply two parity projectors. Assign the two small blocks (two choices each), divide by 2! to forget ordering, giving
```
c2=(3^m+(-1)^m-2)/2.
```
For m=1 this is zero, as required. In H=1+2c1+4c2 the parity terms cancel exactly:
```
H(C3[TT_m,TT_2,TT_2]) = 4*3^m+5*2^m-11.
```
Direct Hamilton subset DP checked m=1 through 13, giving
11,45,137,393,1121,3225,9377,27513,81281,241305,718817,2146233,6418241.
The base-3 term is essential: this family cannot be expressed by a fixed polynomial in 2^m (growth exponent log_2 3). Thus the passage from the safe Mersenne regime to packing number two brings an actual new base, not just a new coefficient. The sequence itself may have been encountered in older blowup calculations; the general bounded-packing register and its proof are the point here.

## 4. Connections

- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): disjointness is precisely the global capacity read, not a product of marginal triangle counts.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): the second packing introduces an additional exponent base at the first admissible repeated visit.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): the old no-reentry condition is now replaced by a bounded-run count proven via cutting cycles.
- [Peer exact unique-max packing law](https://github.com/eliottcassidy2000/each-problem/commit/7a5ad0a14e7d47e2cddc072b27caa31c4afb87a8): keeping a literal packing polynomial distinguishes boards with the same scalar H. Here the signed projector further explains why the final H can lose an entire parity mode that its two coefficients retained.

Next: classify templates with kappa<=2 over unbounded multiplicity vectors, and determine which 3^m/2^m mixtures can generate a genuinely reusable arithmetic branch. It is not legitimate to claim that this finite exponential register yields five-core completeness, or unrestricted Chan–Pak.
