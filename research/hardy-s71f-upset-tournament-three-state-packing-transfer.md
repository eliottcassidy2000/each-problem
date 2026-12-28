# Transfer 514 (S71f): the binary upset-tournament pack compiler

Source https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f . We use the minimum-triangle strong family, also called upset tournaments. Its classical classification and 2^(n-4) count are due to Burzio and Demaria (1990), https://doi.org/10.1002/jgt.3190140606 , summarized in https://www.cs.rhul.ac.uk/~gutin/paperstsp/t1.pdf#page=28 . The contribution here is the explicit named odd-cycle interval compiler, constant-size transfer and its exact fugacity-2 cancellation; not a claim of discovering the classical family.

## Self-contained binary chart

For a strong n-tournament (n>=4), sorted outdegrees d_i satisfy sum_{i<=k}d_i>=binom(k,2)+1 for k<n, as the prefix emits at least one arc. Equality at every k gives the sorted vector (1,1,2,3,...,n-3,n-2,n-2), which majorizes every other strong score vector. Since c3=binom(n,3)-sum_i binom(d_i,2), strict convexity gives minimum n-2 exactly at this score vector.

Order vertices 0,...,n-1 by that vector. Start from all edges high->low. The reversed upward edges cross each proper prefix exactly once, so their intervals form a single tiled path 0=i_0<i_1<...<i_t=n-1. Conversely any such path gives that score vector and is strong: path nodes can reach n-1 and then 0 (if only one upward edge, route through an unused internal vertex); off-path vertices are accessible from n-1 and lead to 0. At n>=4, swapping the tied low labels toggles inclusion of vertex 1 in the path, and swapping the tied high labels toggles n-2. Normalize both to be absent; the other n-4 membership bits are independent. An isomorphism must preserve scores, hence can only use these two swaps; the normalized choice is unique. This gives the known 2^(n-4) isomorphism classes, all rigid. Each directed cycle has a consecutive upward-path interval and a downward traversal of selected holes, as below, so there is exactly one spanning directed cycle.

## Actual odd-cycle packing interval recurrence

For 0<=s<t<=t_max, the only upward edges crossing the cuts from i_s to i_t are the consecutive path edges. A directed simple cycle with minimum i_s and maximum i_t must cross every intervening cut upward and downward exactly once: the upward edge is unique and the crossings balance in a cycle. Its whole ascending segment is therefore forced, and after i_t it descends through a chosen subset of off-path interior sites in decreasing order. Conversely each such subset produces exactly one cycle if the total length is odd >=3. Write g=i_t-i_s-(t-s) for the off-path count. The number of odd cycles supported on this path interval is
w_{s,t}=2^(g-1) if g>0, and 1[t-s even] if g=0.
Different cycles on disjoint path intervals are exactly disjoint cycles; when intervals overlap they share a marked vertex, and otherwise their holes cannot overlap. Consequently the independence polynomial for packs of literal cycles is the interval recurrence
F_j=F_(j-1)+z sum_{s<j}w_{s,j} F_(s-1), F_(-1)=1,
where F_j uses the first j+1 path sites. No collapse of directed-cycle multiplicities occurs.

An even simpler scan uses state (F,E,O): completed pack weight and open candidate interval parity counts, with any earlier completed packs included. For each unmarked hole, choose whether to use it in the hypothetical open cycle. For each marked path site, all old open intervals include it, so parity toggles, and those becoming odd may close; a new open interval starts from the OLD completed pack value. Thus, column vectors,
M0:(F,E,O)->(F,E+O,E+O),
M1:(F,E,O)->(F+zE,O,E+F).
Initialize (1,0,0), scan the normalized frame '10', the n-4 arbitrary bits, then '01', and return F. At least two endpoints are used at closure, so odd length automatically means >=3. This is O(n) arithmetic operations for fixed z, and a polynomial-time full coefficient compiler; no subset enumeration. The state matrices are literal binary marked structure, not a guessed spectral approximation.

## Exact sum over the entire binary minimum-triangle family

Let S_n(z)=sum I_T(z) over the 2^(n-4) normalized classes. The fixed initial frame sends (1,0,0) to (1,1,1). The final frame reads row (1,z,z). Hence
S_n(z)=(1,z,z) T(z)^(n-4) (1,1,1)^T,
T(z)=M0+M1=[[2,z,0],[0,1,2],[1,2,1]].
Its characteristic polynomial is lambda³-4lambda²+lambda+6-2z. Thus the complete family sum obeys an exact order-three recurrence for every fugacity.

At z=2, the subspace F=O is invariant and contains the starting vector. The reduced transfer on (F,E) is [[2,2],[2,1]], so S_(n+2)(2)=3S_(n+1)(2)+2S_n(2), n>=4; starting sums **5,18,64,228,812,...**. The uniform-class mean Hamilton count has growth (3+sqrt(17))/4, with the exact recurrence after normalizing by 2^(n-4); this is not a uniform random tournament mean. At z=3, the characteristic constant vanishes, and the family sum satisfies S_(n+2)(3)=4S_(n+1)(3)-S_n(3) from n>=5 (also at n=4 by direct start), beginning 7,26,97,362. This is a concrete 2–3 bridge through different mechanisms (invariant subspace vs zero eigenvalue), not a heuristic multinacci interpretation.

## S71f's triangle-five-cycle gap and a new family collision

If a tournament has exactly three directed triangles, the strong-component size bound c3>=n-2 makes each nontrivial core size<=5. The possible nontrivial core types are one size-5 upset tournament, size-4 plus size-3, or three size-3 cores. The first has exactly one 5-cycle by the explicit chart, the others none. Thus t3=3 forces d5=1 at total order 5 or 6, as in the archive; for n>=7 d5 may be zero. The archive's pigeonhole argument alone was insufficient, while this classification and the previous alpha1-budget proof are global.

Within the minimum-triangle family, even the complete named scores and alpha1 plus H do not determine I. The first common order with collision in this family is 11: normalized interior masks 52 and 83 (bits index i+2, zero-based labels) give I=1+62z+34z² versus 1+62z+30z²+2z³, both H=261. Exhaustive binary chart scans at n=4..10 found none. Direct cycle DFS, separate disjoint-support packing DP and direct Hamilton endpoint DP independently verified all 255 normalized charts through n=11. The known general strong thresholds (alpha1=36 across orders and 43 at fixed order) also have the corrected 128-bit replay at https://github.com/eliottcassidy2000/each-problem/commit/8baf97fe1ff6517271ffb49a90535e787e929c83 . Neither result asserts general Chan–Pak coverage.

Three archive lenses: S71f source above, https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c simplex-cuboid, and https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 physical disjoint-pair onset. Nemenyi's transitive-core early stop https://github.com/eliottcassidy2000/each-problem/commit/eea88730431c04dbe7d0c32f212543432fdf75e4 handles the single-return extreme; the chart here allows every tiled ascent path.

Replay: for each n, iterate masks 0..2^(n-4)-1, form the path endpoints and optional bits, construct a downward tournament and reverse exactly consecutive path edges. Count cycles by DFS with minimum start, then disjoint support packs (retain support multiplicities), compare to the three-state scan and to H from Hamilton path endpoint DP. For n=4..11 the numbers of distinct H are 1,1,2,5,6,12,19,32; minima 5,9,15,25,45,75,125,225 and maxima 5,9,17,33,65,129,257,513.
