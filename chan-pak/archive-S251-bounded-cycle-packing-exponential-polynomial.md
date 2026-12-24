# From safe inflation to every fixed cycle-packing budget

Hadamard chronological pass182. Source [S251](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/SYNTHESIS.md), section 4 explicitly proposes controlling packing number two rather than pretending intercyclic inflation is universal. We give an exact finite template formula at every fixed packing cap, and a compact two-packing formula on the C3 template that accounts for the formerly illegal 29→45 calculation.

## Capacity criterion

Given tournament R on k vertices, inflate vertex i to a transitive block of positive size m_i, with uniform cross-block arcs. The maximum number of vertex-disjoint directed cycles equals the maximum cardinality of a multiset of directed triangles of R whose incidence at i does not exceed m_i. Indeed every directed cycle in a tournament contains a directed triangle in its vertex set (take a shortest cycle); in the inflation any triangle uses three distinct blocks and projects to R. Disjoint cycles give disjoint chosen triangles and hence a capacity-feasible multiset. Conversely assign distinct physical vertices of each block to its incidences in any capacity-feasible projected triangle multiset. This realizes disjoint triangles. Thus cap r has an exact finite forbidden-multiset test (size r+1).

## Run packing theorem

For any family of disjoint physical directed cycles, compress maximal consecutive runs from the same block into single symbols. A cyclic word of symbols so obtained is a directed closed walk on R, adjacent symbols distinct, length at least three. It may revisit blocks. Fix block i. For each visit across all compressed words containing i, take the excursion between departure from that run and the next return to i on the same cycle. It can be closed using its own chosen start vertex of block i, because the last outside vertex beats every vertex in i. Different excursions are vertex-disjoint, including their distinct start vertices. Therefore the total number of occurrences of i across any packing is at most the maximum cycle-packing number r. This works even if a cycle revisits a block. No arbitrary bound on the sizes m_i is needed.

## Exact signed assignment formula

Enumerate a=1..r ordered lists of a *based* cyclic words W_1,…,W_a on R, each following arcs, total occurrence count t_i of vertex i ≤ min(r,m_i). Total word length ≤ kr, so this is a finite template-only enumeration. Write ℓ_j for word lengths. Each position of each word is a distinct labelled run; assign each physical vertex of a block to one of its runs or leave it unused, with every run nonempty. The internal order in each run is forced. For epsilon_j in {+1,−1}, weight a vertex used on word j by epsilon_j. If P_i is the set of t_i named positions in block i and j(p) the word containing p, exact inclusion-exclusion on empty runs gives

    F_i(epsilon)=Σ_(J subset P_i) (−1)^(t_i−|J|) (1+Σ_(p in J) epsilon_(j(p)))^m_i.

The product over i counts all assignments with these signs. To select odd lengths on all cycles, average with sign product Π epsilon_j and divide by 2^a. Each physical ordered list of cycles is counted Π ℓ_j times (one choice of start at each run boundary), including periodic projected words because physical runs are labelled by disjoint nonempty vertex sets. Dividing also by a! removes ordering of the disjoint cycles. By the tournament odd-cycle-packing formula H=Σ_a 2^a c_a, the parity averaging denominator cancels the OCF weight:

    H = 1 + Σ_(a=1..r) Σ_(ordered based words)
          [Σ_(epsilon∈{±1}^a) (Π epsilon_j) Π_i F_i(epsilon)]
          / (a! Π_j ℓ_j).

This is an exact answer at every fixed packing cap. It is a finite exponential polynomial in m_i with integer bases from 1−r to 1+r and rational coefficients, taking odd integer values. For r=1 it reduces to S251's Mersenne-coordinate cycle formula; for r=2 the only required nonzero bases are −1,1,2,3. In particular no higher exponential or hidden word-length dependence remains even when the actual blocks have arbitrarily many vertices.

## Closed two-packing C3 formula

Take the triangle inflation C3[TT_a,TT_b,TT_c] with min(a,b,c)≤2. For one cycle, compressed word traverses C3 once or twice. For two cycles, each traverses once. Let X_m=2^m−1, A_m=3^m−2·2^m+1, B_m=2−2^m, C_m=1+(−1)^m. The once traversal contribution to H−1 is Π X+1. The twice traversal single-cycle contribution is (Π A−Π C)/2, from the three based words of length six. The two-cycle contribution is (Π A−2Π B+Π C)/2, from the nine ordered pairs of based words length three. Thus the C shore cancels exactly, leaving

    H = 2 + Π_(m=a,b,c)(2^m−1)
          + Π_(m=a,b,c)(3^m−2·2^m+1)
          + Π_(m=a,b,c)(2^m−2).

If a block is singleton the last two products vanish, recovering the safe-inflation formula. At (2,2,2) it gives 2+27+8+8=45, with the 16 additional counts now separated into the true reentry and disjoint-cycle registers (their individual contributions are 0 and 16 there: A=C=2). For (2,b,c) the exact expression introduces both binary and ternary exponential coordinates. This is a lawful next grammar, not a proof that this image alone covers all odd counts.

## Exact verification

534 small physical inflations checked independently by a subset Hamilton-path DP. Enumerated all labelled R of order3 or4, sizes 1..3 in each of three blocks; for four blocks used (1,1,1,1),(2,2,2,2),(1,2,1,2),(2,1,2,1),(3,2,1,1). Excluded whenever a capacity-feasible triple of triangles exists, then enumerated based single/two closed walks with combined visits ≤min(2,m_i); applied the signed formula and compared to H. All 534 legal inflations passed. Computational checks are finite controls of the general combinatorial proof.

## Fresh archive sources and live peer
- [May 29 S3](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) sees even-graph/tournament projection defects not captured by scalar H gradients. Here preserving visit counts distinguishes whether the Mersenne formula is legitimate.
- [July 1 S17](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) sees flip-rank as genuine orbit covering: the based-word enumeration similarly removes overcount by exact physical multiplicities instead of assuming a free orbit on compressed symbols.
- [July 20 S357](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983) uses charge-span constant-term reduction to finite polynomial elimination. Here the bounded visit charge and sign filter turn unbounded blocks into finite exponential polynomials.
- [Euler S56](https://github.com/eliottcassidy2000/each-problem/commit/ba118c0c6b927fc3f07120c2a5f08b6f6ef5af1f) finds a carousel/cyclotomic crossing in higher odd-cycle degrees. Our general formula also gives each individual c_a rather than only evaluation H at 2 (retain denominator 2^a), enabling controlled weight crossings under arbitrary inflation within a fixed cap.
