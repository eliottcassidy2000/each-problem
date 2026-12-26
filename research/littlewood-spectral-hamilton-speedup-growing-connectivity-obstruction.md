# Spectral speedup obstruction persists with growing vertex connectivity

Archive transfer 768/5413, index 504, [Opus S90ag](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17). The proposed hierarchy contains useful cheap statistics, but the claim of a uniform 1% spectral approximation has no error estimate. We extend the [two-singleton strong closure](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/tournament_odd_cycle_gram_switch_classification_and_hamilton_twins_20261210.md) to growing connectivity, using all ordered path-cover levels of the nine-vertex regular cospectral pair.

## Source replay and correction

Exhaustive independent Held–Karp path DP, transitive-triple edge union, reachability and scores for all 32768 labeled tournaments of order six give 720 total-order-core boards of H=1 and 720 of H=17. Excluding these, 12 of 21 observed score classes are H-constant, agreeing with the source. Including them, 13 of 22 classes are H-constant. The triangle count is redundant given scores, by c3=binom(n,3)−sum binom(d_i,2). The statement H≡1+2c3 mod 4 fails for 15360 of the 32768 boards. The actual [OCF digit theorem](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/01-canon/theorems/THM-466-the-2-adic-digits-of-H-are-odd-cycle-collection-counts.md) uses all odd directed cycles, not triangles alone; counting its few-cycle collections does not by itself give a polynomial-time algorithm. Standard subset DP is O(n²2^n) arithmetic operations, not factorial enumeration. A speedup relative to factorial brute force is not evidence for a certified approximation.

## All ordered-cover polynomials of the founders

Let F_j(T) be the number of ordered j-slot path covers of T, permitting empty paths, with each vertex in exactly one slot. Let N_j(T) count the covers with no empty slots. Thus F_j(T)=sum_s binom(j,s)N_s(T). The [regular cospectral founders](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) are the row-mask boards L=(156,105,58,480,202,337,389,294,23) and R=(154,108,57,480,202,337,389,294,23). Each row has four wins, and their skew spectra agree by the traces at degrees 2,4,6,8 in that source. The ordinary adjacency spectrum agrees too: the constant vector has eigenvalue 4 and on its orthogonal complement A=(K−I)/2 for skew sign matrix K.

Here are all the nonempty ordered-cover entries, computed independently by successive subset convolution of exact Hamilton paths on each subset.

|j|N_j(L)|N_j(R)|
|---:|---:|---:|
|1|3281|3275|
|2|43122|43098|
|3|253722|253698|
|4|874800|874800|
|5|1934280|1934280|
|6|2812320|2812320|
|7|2630880|2630880|
|8|1451520|1451520|
|9|362880|362880|

Therefore for **every integer j≥1**,

    F_j(L)−F_j(R)=6j+24 binom(j,2)+24 binom(j,3)=4j³+2j.

In particular all slot counts order the pair in the same direction, despite the full spectral collision. This extends the two-slot read F_2(L)=49684, F_2(R)=49648.

## Strong closure of arbitrary width

Take U_L as an ordinal sum of r copies of L, and U_R similarly. Optionally append a common transitive block of s singletons. F_j is multiplicative under ordinal sum: for each slot each original block contributes one path or no vertices, and concatenation in block order is forced. Therefore

    F_j(U_L)=F_j(L)^r j^s,  F_j(U_R)=F_j(R)^r j^s.

For k≥1 adjoin two transitive k-vertex blocks X,Y and orient every cross arc U→X→Y→U. Denote the resulting boards V_L,V_R. Assume |U|≥k. Their vertex connectivity is exactly k: deleting fewer than k leaves all three blocks nonempty, hence preserves strong connectivity even if individual blocks fragment; removing X eliminates the cycle and disconnects strong reachability.

They have the same named scores, same skew characteristic polynomial and same ordinary adjacency characteristic polynomial. Indeed partition U into its regular nine-vertex cells and individual appended singletons, and X,Y into singleton cells. The block-constant subspace has the same matrix in both boards. On each nine-cell zero-sum subspace the coupling to every other cell vanishes, and the two within-cell spectra agree. These subspaces plus the block-constant subspace give a direct sum, proving the characteristic-polynomial assertions for both matrices. The triangle counts follow from the named scores. No assumption of global regularity is used.

Every Hamilton path in V compresses into a word of consecutive runs in U,X,Y. The transitions must follow the oriented three-cycle. If there are j U runs, then between consecutive U runs both X and Y must occur, so 1≤j≤k+1. For each fixed legal word, the j ordered nonempty U paths can be chosen independently of the X and Y path covers. Thus

    H(V)=sum_(j=1)^(k+1) c_j N_j(U)

with the same nonnegative integers c_j for L and R. There is at least one legal word at j=k+1: U X Y U ... X Y U with each X,Y run a singleton, so c_(k+1)>0. For k=1 this specializes to H(U)+F_2(U), the earlier archived gate. For r=1 and k=1,2,3 direct Hamilton DP gives (52965,52923), (1784053,1783483), (96339021,96328035).

## Uniform amplification with k growing

For every nonempty T and j≥1, F_(j−1)(T)/F_j(T)≤1−1/j (F_0=0). Count pairs of a cover and a chosen empty slot: at most j−1 empty slots per cover, while for each slot the number with that slot empty is F_(j−1). Thus for U_L,

    N_j(U_L) ≥ F_j(U_L)[1−j(1−1/j)^r].

This follows by the union bound on empty slots, with the sharper exponent r (already the factor from each nine-cell). Also N_j(U_R)≤F_j(U_R). For each j, F_j(R)≤9! j^9: assign each of nine names to a slot, then order each slot, at most 9! choices in total per assignment. Combining with the explicit polynomial gap gives

    N_j(U_L) ≥ N_j(U_R)
       [1−(k+1) exp(−r/(k+1))]
       [1+4/(9! (k+1)^6)]^r

whenever the displayed first factor is nonnegative. The conclusion also holds if the right cover count is zero. Multiplication with nonnegative c_j gives the same lower bound on H(V_L)/H(V_R).

Take k=floor(r^(1/7)). Then vertex connectivity tends to infinity and the lower bound on the Hamilton-count ratio tends to infinity, at least exp(c r^(1/7)) for some absolute c>0 and sufficiently large r. Padding with s singletons supplies every sufficiently large order: choose r maximal with 9r+2 floor(r^(1/7))≤n and s=n−9r−2 floor(r^(1/7)); s is bounded. Accordingly the connectivity has order n^(1/7), and the ratio is unbounded on identical **complete spectra, named scores and triangle counts** at every sufficiently large order.

More generally any fixed 0<δ<1/6 works with k=floor(r^δ), giving connectivity Θ(n^δ) and ratio at least exp(c_δ n^(1−6δ)). At fixed k, because F_j is strictly increasing in j for a nonempty founder and all lower j are exponentially subdominant, the exact exponential rate is F_(k+1)(L)/F_(k+1)(R)>1. We did not prove a proportional-connectivity or regular-tournament version. In particular this does not resolve the fixed regular founder family's high-degree Walsh tail.

This excludes every approximation rule depending *only* on those statistics with any fixed relative error <1, even if it uses unbounded computation, because two identical input records eventually demand disjoint approximation intervals. It does not exclude algorithms with additional marked input, or prove any general algorithmic hardness.

## Replay and three archive lenses

The ordered cover table can be reproduced with h[0]=1, h[S]=Hamilton paths on subset S by endpoint DP. Set g_0[0]=1, g_0[S≠0]=0, and g_j[S]=sum_(nonempty B⊆S) h[B]g_(j−1)[S−B]. Then N_j=g_j[V]. Direct exact integer DP on the three expanded sizes checked both sides independently; the full six-site source audit is also independent.

- [Marked Ihara/Mizuno–Sato heights](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/ihara_mizuno_sato_marked_heights_20261130/README.md): the two-slot gate is a physical seam, not solely a spectral moment.
- [Hadamard's two-apex seam reader](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/hadamard_two_apex_hamiltonian_seam_reader_20261211.md): the run word counts the occurrences of each child, retaining its full ordered cover profile.
- [Ternary cover bank necessity](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/ternary-hamilton-cover-bank-modulus-each-order-necessary.md): an observer that collapses different orders of path covers loses information before outer composition.
- [Peer's cospectral fiber first correction](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/lagrange-cospectral-fiber-first-degree-six-correction.md) keeps global regularity; the present construction allows irregular boards and proves an unbounded gap instead.
