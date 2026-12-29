# C030: why the Petersen two-rail address budget is rigid at 3 and 5

Corpus coverage: authenticated forwarded convo.md SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, lines 14501–15000. Read all 500 lines. Themes include odd-cycle Burnside sectors, triangular curvature debt 12, Petersen cut surgery, the sixteen-address order-five chart and physical Moore row completions. The new independent result here addresses the unusually uniform Petersen tree count, not the unrelated numerical echoes or unproved Moore/Fermat/Chan–Pak implications.

## 1. General two-rail model and exact two-spoke fiber

Take two undirected simple n-cycles on the same address set, one on each shore, n≥3, and match corresponding vertices by spokes. For every nonempty subset S of spokes let Z(S) count spanning trees using exactly S. As in the pinned discussion, contract S, delete unchosen spokes, and split each rail into its intervals between marked addresses. Each interval of length l is either retained or cut once, with l choices; a second cut isolates an internal vertex. The retained intervals form a spanning tree of the contracted address multigraph; hence
 Z(S)=product(l) times the ordinary weighted-tree count with edge conductances 1/l
for the two rail interval multigraph, including loops (they are never retained). This is an exact reversible weighted deletion/contraction tree read.

For one spoke the two loop lengths are n, so Z({i})=n². For two spokes i,j let a be the distance along one orientation of the outer rail, b along one orientation of the other. Their interval lengths are a,n−a,b,n−b; one of the four must be retained. Therefore
 Z({i,j})=n[a(n−a)+b(n−b)].

The formula works for *any two labeled cyclic orders*, not just generalized Petersen step rails.

## 2. Rigidity of uniform pair fibers, and the 3→5 split

**Theorem.** If Z({i,j}) is constant on all unordered pairs, then n=3 or n=5. At n=3 both cyclic orders are the unique triangle; at n=5 the two cycles must be complementary Hamilton cycles of K5, giving Petersen up to relabeling. Conversely these two cases are uniform not merely on pairs but on all spoke subsets of the same cardinality.

Fix an address i and set f(d)=d(n−d) for 1≤d≤floor(n/2). The multiset of its distance-f values in either rail is the same. Constancy on the pairs from i makes this finite multiset invariant under reflection about half the constant. If n≥6 there are at least three distinct values and their successive positive spacings are n−2d−1, *strictly decreasing*. Reflection would force the spacing list to equal its reversal; impossible. At n=4 there are two values f(1)=3, f(2)=4 with different multiplicities two versus one, so reflection is again impossible. At n=3 there is only one value. At n=5 the values 4 and 6 have equal multiplicity; each outer adjacent pair must therefore be inner nonadjacent, and vice versa. This says the cycles are complementary, and determines the inner rail uniquely once the outer is fixed. The resulting graph is precisely the Petersen graph.

For n=3, all singletons have Z=9, all pairs Z=12, all three spokes Z=12 (contract to a doubled triangle with three spanning-tree shapes, four parallel choices each); total trees 3·9+3·12+12=75, the triangular prism.

For n=5, the exact cardinality law Z(S)=25|S| holds:
* k=1 and k=2 follow from the loop and pair formulas.
* k=3: by the dihedral order and exchange of rails, take S={0,1,2} with outer step 1 and inner step 2. The interval lengths along the 3 pairs (01,12,02) are (1,1,3) on the outer and (2,2,1) on the inner. Product is 12, combined conductances are (3/2,3/2,4/3); the weighted-tree count is 25/4, giving 75.
* k=4: delete one address. The remaining K4 has all conductances 1, plus two disjoint matching edges of weight 1/2 from the omitted rail intervals. Product of lengths is 4. Weighted Laplacian nonzero eigenvalues 4,5,5 give tree count 25, hence 100.
* k=5: contraction yields K5, whose 125 spanning trees follow from Cayley or the constant Laplacian eigenvalue 5.

Hence the complete spoke-count generating polynomial of Petersen is exactly 125 z(1+z)^4. For n=5 the abstract address decomposition into four independent bits and three quinary symbols is explained by its exact conditional spoke fibers; the pair-rigidity proof shows no arbitrary two-cycle enlargement preserves cardinality-uniform fibers. This does not construct a constant-memory local codec for each fiber, or prove Moore-57 nonexistence.

## 3. An all-order quantitative obstruction

Even the average and variance of the pair fibers enforce the failure. For any fixed address i, average over j≠i:
 E Z({i,j})=n²(n+1)/3,
because sum_{a=1}^{n−1}a(n−a)=n(n²−1)/6 in each rail.

For n=2m+1 odd, the variance obeys
 Var Z({i,j}) >= n² (m²−1)(m²−4)/45
uniformly for every choice of the two cyclic orders and every root. Indeed both f(a)-lists consist of each f(1),...,f(m) twice. By the rearrangement inequality, the smallest squared sum for their pairings is achieved by opposite sorting (equivalently exchanging two equally ordered values reduces the cross term). The minimized list has entries f(d)+f(m+1−d), each twice. If d is uniform on 1..m and t=d−(m+1)/2, this is a constant minus 2t². Therefore its variance is 4 Var(t²)=(m²−1)(m²−4)/45, by the elementary second/fourth centered moments of a discrete uniform variable. Multiplying by n² gives the claimed bound. It is sharp as a root-wise list bound: choose the second cyclic order so that each first-rail distance d from i becomes m+1−d, two for two. Root-wise optimum does not imply simultaneous optimum at all roots.

This is a measurable obstruction, of order n^6 in the variance of the count, not merely an inability to spot a numerological pattern. At odd m≥3 the lower bound is strictly positive. For the requested 3→5 theme, the variance vanishes at m=1,2 only.

## 4. Exact finite checks and scope

Enumerate undirected rail orders with root 0 fixed and first nonroot label less than last. Counts of all orders through n9: 1,3,12,60,360,2520,20160. Uniform pair-law orders: 1,0,1,0,0,0,0. For a single fixed root the minimum variance before multiplying n² at n7 is 8/9, at n9 is 4, attaining the formula. For Petersen independently enumerate all 31 nonempty spoke subsets and all two 5-bit rail cut masks with total k+1 cuts; union-find checks acyclicity of nine remaining physical edges. The conditional outer cut count polynomials (coefficient by number a of outer cuts, starting at a=1) are:
 k1 (25);
 k2 (30,20) or (20,30);
 k3 (20,40,15) or (15,40,20);
 k4 (10,40,40,10);
 k5 (5,30,55,30,5).
All sum to 25k; the two rail-exchange variants expose marks even within the exact equal-mass fiber. The independent quinary symbols cannot simply be interpreted as arbitrarily chosen opposite rail cuts: the physical cut split is distribution-dependent.

Three archive lenses: [27/125 spectral carries and Petersen prime fibers](https://github.com/eliottcassidy2000/math/blob/main/research/weil-moore-27-125-spectral-carries-and-pollock-fermat-fibres.md), [the literal seven-cell Baer quotient](https://github.com/eliottcassidy2000/each-problem/commit/f8a23aa9340148cbcfdaba0e58b8f8f01c22fc41), and [paired rank/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Like Fermat's [conditional Moore trade gap](https://github.com/eliottcassidy2000/each-problem/commit/4d6631433ec083b1b197e336cbd11751bd778515), the proof identifies a literal finite structural constraint rather than a correspondence inferred from a shared count. No assertion that the same two-rail model encodes *every* degree-57 Moore completion.
