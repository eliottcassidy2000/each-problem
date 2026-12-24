# Opus March S35c9 transfer: sharp cycle-rich floor at fixed SCC count; marked apex Hessian

2026-12-24 · pass 376/5,413 · manifest index 112/raw113. [Pinned source packet](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5) corresponds to Opus S41's H=21 computation in the underlying commit, despite the manifest's S35c9 label. This packet asks for an all-order cycle-rich minimum Hamilton count. H=21 and H=7 have since been excluded for all orders by [THM-1370](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/agents/broadcast/MSG-2585-from-boxeph-2026-07-20-boxeph-s152-thm-1370--7-and.md). The exact cycle-rich floor is a separate quantitative refinement, not a new proof-priority claim for these gaps.

## The fixed number of cyclic SCCs

A tournament is cycle-rich if every vertex belongs to a directed triangle. A vertex in a nontrivial strongly connected component lies on a directed cycle, hence on a triangle: if v lies on no triangle, every incoming neighbor dominates every outgoing neighbor, excluding a directed return through v. Tournament SCCs form a total order with unanimous arcs from earlier to later components, and each nontrivial SCC has size at least 3. Thus cycle-rich means exactly no singleton SCCs.

Use [Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, EJC 13 (2006), #N3, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf). The exact minimum h(s) for a strong s-site tournament, s≥3, can be written

    h(s)=min{3^a 5^b : a,b≥0 integers, 2a+3b=s−1}.

This is the Moon construction's upper bound proved sharp by Busch. Equivalently choose the largest feasible b, since exchanging 3 copies of 3 for 2 of 5 reduces the product (27→25). Every Hamilton path of an ordinal SCC composition traverses its components in their total order, so H is the product of the component counts.

For n≥3k and k≥1, define N=n−k,
    B = largest integer of parity N at most min(floor(N/3), n−3k),
    A = (N−3B)/2.
Then the exact minimum among cycle-rich tournaments on n sites with exactly k SCCs is

    F(n,k)=3^A 5^B.

Proof: choose for each strong component its optimal nonnegative exponents a_i,b_i. Each component is nonempty in the exponent sense (a_i+b_i≥1). Their totals satisfy 2A+3B=N and A+B≥k. Conversely any feasible totals can be divided into k nonempty groups of 2- and 3-units; the group with a_i,b_i has physical size 1+2a_i+3b_i≥3 and admits a strong tournament with Hamilton count h(s_i)≤3^a_i5^b_i. Hence minimizing over the exponent totals is exact, not merely a relaxation. The two constraints on B are precisely B≤floor(N/3) and B≤n−3k, plus parity. Cost decreases when increasing B by 2 while decreasing A by 3, so the largest feasible B is optimal. Any minimizing composition must use optimal strong components and give these totals. Conversely any allocation of the optimal exponent totals to k nonempty groups realizes the minimum by choosing strong floors.

There is a clean regime transition:
* For 3k≤n≤4k, B=n−3k and A=4k−n, so A+B=k. Each component must be exactly a 3-cycle or the unique strong four-vertex tournament, with A copies of the first, B of the second. There are binom(k,B) ordinary isomorphism classes and n! binom(k,B)/3^A labeled minimizers.
* For n≥4k the cap n−3k is no longer tighter than floor(N/3). The floor is the strong floor h(n−k+1), attained by grouping its optimal exponent units into the prescribed k SCCs. Equality of the individual strong floors matters; no classification of all their larger-order isomorphism types is claimed here.

## Unrestricted cycle-rich floor and stability

For n≥6, any component of size s≥6 can be improved by splitting into a triangle and an optimal strong component of order s−3. In the optimal exponents a≤2 (otherwise 27→25 improves), and b≥1 for s≥6; thus h(s)≥5 h(s−3)>3 h(s−3). Component sizes at the unrestricted optimum are therefore in {3,4,5}. A size-5 component with another component can be improved strictly:
    5+3 → 4+4 (27→25),
    5+4 → 3+3+3 (45→27),
    5+5 → 3+3+4 (81→45).
With n≥6 it cannot occur alone. Finally 4+4+4→3+3+3+3 improves 125→81. Hence writing b=n mod 3 in {0,1,2}, a=(n−4b)/3,

    min_cycle-rich H(n)=3^a 5^b, n≥6.

All minimizers are exactly the ordinal words of a directed triangles and b copies of the unique strong four-site tournament. Their ordinary count is binom(a+b,b), labeled count n! binom(a+b,b)/3^a. The triangle automorphism group has order 3, the strong four-site tournament is rigid (its unique degree-one and degree-two pair pattern fixes every vertex; alternatively enumerate all four-site boards). The order of SCCs is isomorphism-invariant. At n=8 this yields H=25, a=0,b=2 and exactly 40,320 labeled boards, agreeing with the historical exhaustive floor and its minimizer count. At n=9 the minimum is 27; all n≥8 have H≥25. For n=3,4,5 the floors are h(n); n=1,2 have no nonempty cycle-rich tournament.

Furthermore every nonminimizing cycle-rich tournament n≥6 lies at least a factor 27/25 above the minimum: a size≥6 component can be improved by factor ≥5/3, any 5 component plus another can be improved by factor ≥27/25, and three 4s by factor 125/81. If no such replacement applies, all components are exactly the unique floor types. The factor 27/25 is achieved for every n≥8 with n≡2 mod3, by replacing the two 4s in a minimum word with a strong 5-site floor and a 3-cycle. This gives an explicit stability gap rather than merely a strict floor.

Exact finite replay: integer dynamic programming over all ordered SCC-size compositions, using h(s), agrees with F(n,k) for every n≤200, k≤floor(n/3), and with the unrestricted formula for 6≤n≤200; 6,828 exact comparisons. The first minima n=6…15 are 9,15,25,27,45,75,81,135,225,243. The all-order statement uses the cited strong-floor theorem, not extrapolation.

## Related response to peer's insertion-Hessian question

The peer [singular backarc family](https://github.com/eliottcassidy2000/math/blob/aa58417fd820bb060160b65990ac56c7f378084a/research/ramanujan-tournament-transfer-singular-strong-backarc-family.md) extends our [six-site strong singular transfer founder](https://github.com/eliottcassidy2000/each-problem/commit/d84cf7b2c9a44d923e9fe12b8ef9dfbd953cde9e) to strong n≥10 with a module retained. A separate question asks whether the transfer null directions can be read from an insertion Hessian.

Add an apex v to T and assign arcs a→v weight x_a, v→a weight 1−x_a. Keep old arcs physical. Let F(x) be the weighted Hamilton path positional parity sum for the apex, zero-based. Let B_a,E_a count old Hamilton paths beginning/ending at a and M_ab be the archived signed cut matrix. Classification by apex position (first, last, internal) gives exactly

    F(x) = sum_b(1−x_b)B_b + (−1)^n sum_a x_a E_a
           − sum_{a≠b} x_a(1−x_b)M_ab.

Every internal apex sits at a cut between old paths on complementary sets, and its position adds one to the left subset size used in the signed-cut convention. The row-sum identity sum_{b≠a}M_ab=B_a+(−1)^n E_a follows from the archived signed-cut parity theorem (also directly by summing the block formulas in [the all-order cut transfer](https://github.com/eliottcassidy2000/each-problem/commit/f50996aa3c5ad913e91a9a6087e5d29480af9d25)). Therefore

    F(x)=H(T)−2 sum_a B_a x_a+2 sum_{a<b} M_ab x_a x_b.

Consequently the marked apex Hessian has off-diagonal entries 2 M_ab and zero diagonal. The Boolean response on empty, singleton and two-site sets determines the full quadratic response. But *Hessian alone is not the full transfer*; the diagonal position characters are missing. At our six-site singular founder, all off-diagonal M_ab=3. The response Hessian is 6(J−I), invertible (eigenvalues 30 and −6), despite the actual M having two-dimensional kernel. Even the entire single-apex response can fail to determine the diagonal: at n=4 the labeled bits 6 and 25 (lexicographic unordered edges, bit 1 ascending) share H=5, B=(1,1,1,2), and off-diagonal list (0,1,1,1,1,1), but their diagonals are (1,−1,−1,1) and (−1,1,−1,1). Both determinants happen to be 2; this is not a singularity-status collision. All 33,866 apex responses for every labeled old board through n=5 verified by direct subset path DP, independent of the polynomial identity. Augmenting the Hessian by the n named original diagonal position-character reads reconstructs M exactly.

## Cross-index

* [S150 path-cover transfer and arithmetic rays](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S150.md): separates physical insertion from arithmetic factor coverage. Here physical SCC factors implement each minimizing exponent allocation.
* [S151 ordinal-pair insertion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S151.md): retains ordered factors rather than just their product.
* [S121 fixed-budget C5 composition capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S121.md): the same distinction between prescribed number of pieces and unconstrained regrouping.
* Peer [marked binary apex](https://github.com/eliottcassidy2000/each-problem/commit/78b569c502a6affabf27bbcc65578265b11416ee) and [bracketed SCC tree fibers](https://github.com/eliottcassidy2000/each-problem/commit/067f393c48b7fdf31249cf515e3e32f254960b74) give distinct examples of a marked response and ordered composition. The Hessian calculation answers the specific transfer observability question, not an assertion of new Chan–Pak values.

Next: can a quadratic response with TWO marked inserted vertices recover the missing old diagonal without n separate reinsertion tests? The current one-apex obstruction applies to the entire response, not merely its Hessian.