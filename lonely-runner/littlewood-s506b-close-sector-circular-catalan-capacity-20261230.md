# S506b: the strict LRC close-sector gauge has an exact Catalan/circular capacity

Source [S506b actual arc-criteria script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_arc_criteria_loneliness_s506.py) and [HYP-1972 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-arc-criteria-loneliness-s506.md). The reported close-sector tie-rate association with safe-gap count is a coarse scalar read of an exact structural dictionary. We derive that dictionary and completely count its possibilities.

Fix n≥3 named distinct positions on the circle with a fixed labeled cyclic order, threshold 1/n. The strict close-sector graph has i→j iff j is strictly clockwise within distance 1/n from i; all other unordered pairs are ties. This is the literal strict gauge, not its completion by label tie-breaks.

## Exact local read

At least one of the n adjacent gaps is ≥1/n by averaging. An edge cannot cross any such safe gap, since its clockwise span would then be at least 1/n. Each short consecutive gap gives a strict edge. Thus weak components of the strict digraph are exactly the contiguous blocks separated by safe gaps, and the number of weak components equals the number C of safe gaps, including the all-isolated case. The isolated vertices are precisely the locally lonely vertices. Each component is an increasing ordered unit interval graph after rescaling circle length to n and threshold to 1. In particular the gauge has no directed cycles whatsoever; the cyclic structure in its completed tournament comes from tie-filling, not strict close-sector geometry.

If coincident positions are allowed, the original script labels their pair a tie, which loses true local blocking. The same component and isolated-vertex dictionary holds after adding undirected zero-distance edges (or clustering coincident positions with their multiplicities). This correction is necessary: a completely coincident configuration otherwise has an empty strict graph.

If E is the number of strict arcs, component sizes sum to n and each contributes at least size−1 and at most choose(size,2). Hence
```
n−C ≤ E ≤ binom(n−C+1,2).
```
Both extremes are attained for every C: place all short gaps just below 1/n but above 1/(2n), so only consecutive pairs are close for the lower extreme; for the upper place n−C+1 points inside an arbitrarily short connected cluster and use C−1 singleton blocks. The remaining safe gaps can use the leftover circle length, at least C/n. When C=n all gaps equal 1/n. Thus the tie rate alone cannot recover the exact safe-gap count; the marked strict graph does.

## Counting exact close-sector graphs

First fix one designated gap of the circular labels and require it safe. Cut there so all remaining vertices are in the fixed linear order 1,...,n. Each ordered component has, for every i, a last reachable vertex r_i with r_i≥i and r_i≤r_(i+1). An arc i→j occurs precisely for i<j≤r_i.

Every such nondecreasing r-vector is physically realizable. Decompose it into maximal consecutive connected components where each consecutive pair is adjacent. Inside a component write ℓ_j for the least index i≤j with r_i≥j; the ℓ_j are nondecreasing. Starting x_1=0, choose each subsequent point x_j strictly between
```
max(x_(j−1), x_(ℓ_j−1)+1) and x_(ℓ_j)+1
```
where the x_(ℓ_j−1) term is omitted if ℓ_j is the first component index. The right endpoint is larger than x_(j−1): if ℓ_j=j−1 this is obvious, otherwise the preceding point's earlier constraints give x_(j−1)<x_(ℓ_(j−1))+1≤x_(ℓ_j)+1. The other lower term is also strictly below the upper by monotonicity. This inductively realizes exactly the required strict adjacencies with no equal-distance boundary. Choose rationals in the open intervals. Each component of k points has total span <k−1. Their sum is <n−C unless all singleton; distribute the leftover length n among the C intercomponent gaps, each ≥1 (strictly >1 if at least one component is nontrivial). Then divide coordinates by n. This constructs all r-vectors in the circular geometry; rational snapshots can be implemented by integer speeds just as in [S506 mask realization](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103).

There are exactly Catalan C_n such vectors: scan L_i left endpoints in order, and insert R_i after precisely r_i left endpoints (rights in order). The word in L,R has n of each and every prefix has at least as many L as R; conversely any Dyck word recovers the nondecreasing r-vector. Connected components correspond to primitive Dyck factors, since a cut after index i occurs exactly when r_i=i.

For a designated safe gap the number of graphs with C=c safe gaps (equivalently c primitive factors) is
```
N(n,c) = c/(2n−c) * binom(2n−c,n).
```
Indeed a primitive Dyck path of semilength k is an outer pair around an arbitrary Dyck word of semilength k−1, so its generating series is xC(x), where C(x)=1+xC(x)^2. The coefficient of (xC(x))^c in degree n is the displayed ballot number (from Lagrange inversion of C−1=xC², including n=c).

Now no gap is designated in advance. Each actual circular close-sector graph with c safe gaps is counted c times when one of the n gaps is distinguished as a cut. By cyclic symmetry the count for each fixed designated cut is N(n,c), even though labels are retained. Thus the exact number with c safe gaps is
```
(n/c) N(n,c) = binom(2n−c−1,n−1).
```
Summing c=1,...,n by the hockey-stick identity yields the **entire named strict close-sector capacity in a fixed cyclic order**
```
binom(2n−1,n).
```
For n=3,4,5,7,14,18 this gives 10,35,126,1716,20058300,4537567650 respectively. This is roughly 2n−(log₂n)/2 bits of capacity: substantially more than the exact mask capacity of about 0.811n bits, but much less than the unconstrained binary tournament cube of dimension choose(n,2). It is a count of distinct directed graphs with the fixed named cyclic order, not a count of unlabeled graphs or actual trajectories of one speed set.

## Source-era and peer connections

- [S506 local-mask classification](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103) counts just the isolated-vertex mask of the current graph. The exact close-sector structure retains much more pair information and gives an exact map to the gap count.
- [S494 Fibonacci colored support](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) and [S491 forest order](https://github.com/eliottcassidy2000/each-problem/commit/455ea41b44662a980ccde1b0965275c79b89b65f) give two different finite path grammars. The present Dyck decomposition records components and exact cross-pair reach, rather than only local occupancy or tree order.
- [S503 minimum cover girth](https://github.com/eliottcassidy2000/each-problem/commit/c3f84b9eb961b08f380a32c4e349ea178e9dbf1f) uses the genuinely cyclic graph of all forbidden interval endpoints in time; the present strict close graph at one snapshot is always a DAG, so no SCC heuristic can substitute it for the cover.

The full strict gauge plus equality marks is an exact loneliness observer at a snapshot. The outstanding LRC issue is the existence of a snapshot with marked observer 0 isolated along its prescribed integer-speed orbit, not the combinatorics of arbitrary fixed-order pictures.
